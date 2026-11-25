import { createContext, useContext, useState } from 'react';
import { INITIAL_ATHLETES } from '../data/mockAthletes';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [athletes, setAthletes] = useState(INITIAL_ATHLETES);
  const [shortlist, setShortlist] = useState(['ath-1']);
  const [currentUser, setCurrentUser] = useState({
    role: 'player',
    athleteId: 'ath-1',
    name: 'Kiran Gowda',
  });
  const [trialInvites, setTrialInvites] = useState([]);

  const registerPlayer = (playerData) => {
    const newAthlete = {
      id: `ath-${Date.now()}`,
      ...playerData,
      videos: playerData.videoUrl
        ? [{ id: `v-${Date.now()}`, title: 'Skill Showcase', url: playerData.videoUrl, type: 'Practice Clip' }]
        : [],
      achievements: playerData.achievementTitle
        ? [{ id: `a-${Date.now()}`, title: playerData.achievementTitle, year: '2026', level: 'Local' }]
        : [],
    };
    setAthletes((prev) => [newAthlete, ...prev]);
    setCurrentUser({ role: 'player', athleteId: newAthlete.id, name: newAthlete.name });
    return newAthlete;
  };

  const loginAsScout = (scoutName, academy) => {
    setCurrentUser({ role: 'scout', name: scoutName, academy });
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
    setShortlist((prev) =>
      prev.includes(athleteId) ? prev.filter((id) => id !== athleteId) : [...prev, athleteId]
    );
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
        loginAsScout,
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