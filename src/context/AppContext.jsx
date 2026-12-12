import { useState, useEffect } from 'react';
import { AppContext } from './AppContextData';

// These IDs were reserved for the old built-in fixtures. Local registrations
// use timestamp-based IDs and should survive cleanup of the seeded records.
const legacyAthleteIds = new Set(['ath-1', 'ath-2', 'ath-3', 'ath-4']);
const legacyUserIds = new Set(['usr-1', 'usr-2']);

function readLocalData(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function readLocalList(key, keep) {
  const saved = readLocalData(key);
  return Array.isArray(saved) ? saved.filter(keep) : [];
}

export function AppProvider({ children }) {
  const [athletes, setAthletes] = useState(() =>
    readLocalList('sportfolio_athletes', (athlete) => athlete && !legacyAthleteIds.has(athlete.id))
  );
  const [users, setUsers] = useState(() =>
    readLocalList('sportfolio_users', (user) => user && !legacyUserIds.has(user.id))
  );
  const [shortlist, setShortlist] = useState(() =>
    readLocalList('sportfolio_shortlist', (id) => typeof id === 'string' && !legacyAthleteIds.has(id))
  );
  const [currentUser, setCurrentUser] = useState(() => {
    const user = readLocalData('sportfolio_user');
    return user?.id && !legacyUserIds.has(user.id) ? user : null;
  });
  const [trialInvites, setTrialInvites] = useState(() =>
    readLocalList('sportfolio_invites', (invite) => invite && !legacyAthleteIds.has(invite.athleteId))
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    localStorage.setItem('sportfolio_athletes', JSON.stringify(athletes));
  }, [athletes]);

  useEffect(() => {
    localStorage.setItem('sportfolio_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sportfolio_shortlist', JSON.stringify(shortlist));
  }, [shortlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('sportfolio_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('sportfolio_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sportfolio_invites', JSON.stringify(trialInvites));
  }, [trialInvites]);

  const registerPlayer = (playerData) => {
    const normalizedEmail = playerData.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const athleteId = `ath-${Date.now()}`;
    const { password, videoUrl, achievementTitle, ...profileFields } = playerData;

    const newAthlete = {
      id: athleteId,
      ...profileFields,
      email: normalizedEmail,
      videos: videoUrl
        ? [{ id: `v-${Date.now()}`, title: 'Skill Showcase', url: videoUrl, type: 'Practice Clip' }]
        : [],
      achievements: achievementTitle
        ? [{ id: `a-${Date.now()}`, title: achievementTitle }]
        : [],
    };

    const newUser = {
      id: `usr-${Date.now()}`,
      email: normalizedEmail,
      password,
      role: 'athlete',
      athleteId,
      name: playerData.name.trim(),
    };

    setAthletes((prev) => [newAthlete, ...prev]);
    setUsers((prev) => [...prev, newUser]);
    return { ok: true, email: normalizedEmail };
  };

  const registerScout = ({ name, academy, title, contact, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      email: normalizedEmail,
      password,
      role: 'scout',
      name: name.trim(),
      academy: academy.trim(),
      title,
      contact,
    };

    setUsers((prev) => [...prev, newUser]);
    return { ok: true, email: normalizedEmail };
  };

  const loginWithCredentials = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!found) {
      return { ok: false, error: 'No account found for that email. Please Sign Up first.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }

    const sessionUser = {
      id: found.id,
      email: found.email,
      role: found.role,
      name: found.name,
      athleteId: found.athleteId || null,
      academy: found.academy || null,
    };
    setCurrentUser(sessionUser);
    return { ok: true, user: sessionUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updatePlayerProfile = (athleteId, updates) => {
    setAthletes((prev) =>
      prev.map((a) => (a.id === athleteId ? { ...a, ...updates } : a))
    );
  };

  const addSkillVideo = (athleteId, video) => {
    setAthletes((prev) =>
      prev.map((a) =>
        a.id === athleteId
          ? { ...a, videos: [...a.videos, { id: `v-${Date.now()}`, ...video }] }
          : a
      )
    );
  };

  const addAchievement = (athleteId, achievement) => {
    setAthletes((prev) =>
      prev.map((a) =>
        a.id === athleteId
          ? { ...a, achievements: [...a.achievements, { id: `a-${Date.now()}`, ...achievement }] }
          : a
      )
    );
  };

  const toggleShortlist = (athleteId) => {
    const exists = shortlist.includes(athleteId);
    setShortlist((prev) =>
      exists ? prev.filter((id) => id !== athleteId) : [...prev, athleteId]
    );
    setToast({ id: Date.now(), message: exists ? 'Removed from Shortlist' : 'Saved to Shortlist' });
  };

  const sendTrialInvite = (invite) => {
    setTrialInvites((prev) => [{ id: `inv-${Date.now()}`, ...invite }, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        athletes,
        shortlist,
        currentUser,
        trialInvites,
        toast,
        registerPlayer,
        registerScout,
        loginWithCredentials,
        logout,
        updatePlayerProfile,
        addSkillVideo,
        addAchievement,
        toggleShortlist,
        sendTrialInvite,

      }}
    >
      {children}
    </AppContext.Provider>
  );
}
