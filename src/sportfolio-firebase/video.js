import { deleteObject, getBlob, getStorage, ref, uploadBytesResumable } from 'firebase/storage'
import { app } from './firebase.js'

const maxBytes = 50 * 1024 * 1024
const allowedTypes = ['video/mp4', 'video/webm']
const videoRef = (uid) => ref(getStorage(app), 'videos/' + uid + '/highlight')

export function uploadVideo(uid, file, onProgress) {
  if (!file || !allowedTypes.includes(file.type) || file.size === 0 || file.size > maxBytes) {
    throw new Error('Pick an MP4 or WebM video between 1 byte and 50 MiB.')
  }
  const task = uploadBytesResumable(videoRef(uid), file, { contentType: file.type })
  return new Promise((resolve, reject) => {
    task.on('state_changed',
      (snapshot) => onProgress(Math.round(100 * snapshot.bytesTransferred / snapshot.totalBytes)),
      reject, resolve)
  })
}

export const downloadVideo = (uid) => getBlob(videoRef(uid), maxBytes)
export const deleteVideo = (uid) => deleteObject(videoRef(uid))
