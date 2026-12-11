import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const removedDemoAthleteIds = new Set(['ath-1', 'ath-2', 'ath-3', 'ath-4']);

const INITIAL_USERS = [
  {
    id: 'usr-2',
    email: 'scout@sportfolio.in',
    password: 'password123',
    role: 'scout',
    name: 'Coach Vikram',
    academy: 'Bengaluru Sports Academy',
  },
];

export function AppProvider({ children }) {
  const [athletes, setAthletes] = useState(() => {
    const saved = localStorage.getItem('sportfolio_athletes');
    const profiles = saved ? JSON.parse(saved) : [];
    return profiles.filter(({ id }) => !removedDemoAthleteIds.has(id));
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('sportfolio_users');
    const accounts = saved ? JSON.parse(saved) : INITIAL_USERS;
    return accounts.filter(({ athleteId }) => !removedDemoAthleteIds.has(athleteId));
  });

  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = localStorage.getItem('sportfolio_shortlist');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter((id) => !removedDemoAthleteIds.has(id)) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('sportfolio_user');
    const user = saved ? JSON.parse(saved) : null;
    return removedDemoAthleteIds.has(user?.athleteId) ? null : user;
  });

  const [trialInvites, setTrialInvites] = useState(() => {
    const saved = localStorage.getItem('sportfolio_invites');
    const invites = saved ? JSON.parse(saved) : [];
    return invites.filter(({ athleteId }) => !removedDemoAthleteIds.has(athleteId));

    const [toast, setToast] = useState(null);

      const showToast = (message) => {
      setToast({ id: Date.now(), message });
      setTimeout(() => setToast(null), 2800);
  };
  });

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
        ? [{ id: `a-${Date.now()}`, title: achievementTitle, year: '2026', level: 'State' }]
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
    showToast(exists ? 'Removed from Shortlist' : 'Saved to Shortlist');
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

export const useAppContext = () => useContext(AppContext);