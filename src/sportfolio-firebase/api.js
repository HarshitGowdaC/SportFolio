import {
  createUserWithEmailAndPassword, GoogleAuthProvider, sendPasswordResetEmail,
  signInWithEmailAndPassword, signInWithPopup, signOut,
} from 'firebase/auth'
import {
  collection, deleteDoc, doc, documentId, getDoc, getDocFromServer, getDocs, limit,
  onSnapshot, orderBy, query, runTransaction, serverTimestamp, setDoc, startAfter,
  updateDoc, where, writeBatch,
} from 'firebase/firestore'
import { auth, db } from './firebase.js'

export const signUp = (email, password) => createUserWithEmailAndPassword(auth, email.trim(), password)
export const signIn = (email, password) => signInWithEmailAndPassword(auth, email.trim(), password)
export const signInGoogle = () => signInWithPopup(auth, new GoogleAuthProvider())
export const resetPassword = (email) => sendPasswordResetEmail(auth, email.trim())
export const logOut = () => signOut(auth)

const userRef = (uid) => doc(db, 'users', uid)
const shortlistRef = (uid) => collection(userRef(uid), 'shortlist')
const contactRequests = () => collection(db, 'contactRequests')
const rows = (snapshot) => snapshot.docs.map((item) => ({ ...item.data(), id: item.id }))

export function watchAccount(uid, onData, onError) {
  return onSnapshot(userRef(uid), (snapshot) => onData(snapshot.data() ?? null), onError)
}

export async function finishSignup(uid, name, role) {
  await runTransaction(db, async (transaction) => {
    const ref = userRef(uid)
    if (!(await transaction.get(ref)).exists()) {
      transaction.set(ref, { name: name.trim(), role, verified: false })
    }
  })
}

export const ageGroups = ['U14', 'U16', 'U18', '18+']
export const blankProfile = {
  name: '', sport: '', district: '', state: '', ageGroup: 'U18', bio: '',
  videoUrls: [], published: false, guardianConsent: false,
  phone: '', dob: '', guardianName: '', guardianPhone: '',
}

export async function loadAthlete(uid, fallbackName) {
  const [profile, privateData, contact] = await Promise.all(
    ['athletes', 'athletePrivate', 'athleteContact'].map((path) => getDoc(doc(db, path, uid)))
  )
  return { ...blankProfile, name: fallbackName, ...profile.data(), ...privateData.data(), ...contact.data() }
}

function youtubeLink(value) {
  const url = new URL(value)
  const parts = url.pathname.split('/')
  let id
  if (url.hostname === 'youtu.be') {
    id = parts[1]
  } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
    id = ['shorts', 'embed'].includes(parts[1]) ? parts[2] : url.searchParams.get('v')
  }
  if (url.protocol !== 'https:' || !/^[\w-]{11}$/.test(id ?? '')) {
    throw new Error('Enter a valid HTTPS YouTube video link.')
  }
  return 'https://www.youtube.com/watch?v=' + id
}

export async function saveAthlete(uid, input) {
  const {
    name, sport, district, state, ageGroup, bio, videoUrls, published, guardianConsent,
    phone, dob, guardianName, guardianPhone,
  } = input
  const links = videoUrls.map((link) => link.trim()).filter(Boolean)
  if (links.length > 3) throw new Error('Use up to three YouTube links.')
  const batch = writeBatch(db)
  batch.set(doc(db, 'athletes', uid), {
    name: name.trim(), sport: sport.trim(), district: district.trim(), state: state.trim(),
    ageGroup, bio: bio.trim(), videoUrls: links.map(youtubeLink),
    published: published && guardianConsent, guardianConsent,
  })
  batch.set(doc(db, 'athletePrivate', uid), { phone: phone.trim(), dob })
  batch.set(doc(db, 'athleteContact', uid), {
    guardianName: guardianName.trim(), guardianPhone: guardianPhone.trim(),
  })
  await batch.commit()
}

export async function findAthletes(filters = {}, after) {
  const pageSize = 12
  const constraints = [where('published', '==', true)]
  for (const field of ['sport', 'district', 'ageGroup']) {
    const value = filters[field]?.trim()
    if (value) constraints.push(where(field, '==', value))
  }
  constraints.push(orderBy(documentId()))
  if (after) constraints.push(startAfter(after))
  constraints.push(limit(pageSize + 1))
  const snapshot = await getDocs(query(collection(db, 'athletes'), ...constraints))
  const page = snapshot.docs.slice(0, pageSize)
  return {
    athletes: page.map((item) => ({ ...item.data(), id: item.id })),
    next: snapshot.size > pageSize ? page.at(-1) : null,
  }
}

export async function addToShortlist(uid, athleteId) {
  const ref = doc(shortlistRef(uid), athleteId)
  await runTransaction(db, async (transaction) => {
    if (!(await transaction.get(ref)).exists()) transaction.set(ref, { savedAt: serverTimestamp() })
  })
}

export const removeFromShortlist = (uid, athleteId) => deleteDoc(doc(shortlistRef(uid), athleteId))

export async function loadShortlist(uid) {
  const saved = await getDocs(shortlistRef(uid))
  return Promise.all(saved.docs.map(async ({ id }) => {
    try {
      const profile = await getDoc(doc(db, 'athletes', id))
      return { ...profile.data(), id, unavailable: !profile.exists() }
    } catch (error) {
      if (error.code === 'permission-denied') return { id, unavailable: true }
      throw error
    }
  }))
}

export async function sendContactRequest(uid, scoutName, athleteId, message) {
  try {
    await setDoc(doc(contactRequests(), uid + '_' + athleteId), {
      scoutId: uid, athleteId, scoutName, message: message.trim(), status: 'pending',
    })
  } catch (error) {
    if (error.code === 'permission-denied') {
      const sent = await loadRequests(uid, 'scout')
      if (sent.some((item) => item.athleteId === athleteId)) {
        throw new Error('You already sent this athlete a request. Check Requests for its status.', { cause: error })
      }
    }
    throw error
  }
}

export async function loadRequests(uid, role) {
  const field = role === 'athlete' ? 'athleteId' : 'scoutId'
  return rows(await getDocs(query(contactRequests(), where(field, '==', uid))))
}

export const decideRequest = (id, status) => updateDoc(doc(contactRequests(), id), { status })

export async function loadApprovedContact(athleteId) {
  const ref = doc(db, 'athleteContact', athleteId)
  return (await getDocFromServer(ref)).data()
}

export async function loadScouts() {
  return rows(await getDocs(query(collection(db, 'users'), where('role', '==', 'scout'))))
}

export const verifyScout = (uid, verified) => updateDoc(userRef(uid), { verified })
