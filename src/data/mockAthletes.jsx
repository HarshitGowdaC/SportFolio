export const SPORTS = [
  'Athletics',
  'Kabaddi',
  'Football',
  'Cricket',
  'Kho-Kho',
  'Badminton',
  'Volleyball',
];

export const AGE_GROUPS = ['Under-14', 'Under-17', 'Under-19', 'Under-23', 'Senior'];

export const DISTRICTS = [
  'Ramanagara',
  'Mandya',
  'Tumakuru',
  'Mysuru',
  'Belagavi',
  'Kolar',
  'Hassan',
  'Dharwad',
];

export const POSITIONS_BY_SPORT = {
  Athletics: ['100m / 200m Sprint', '400m / 800m', 'Long Jump', 'Javelin Throw'],
  Kabaddi: ['Raider', 'Left Corner', 'Right Cover', 'All-Rounder'],
  Football: ['Striker', 'Midfielder', 'Defender', 'Goalkeeper'],
  Cricket: ['Opening Batsman', 'Fast Bowler', 'Spin Bowler', 'Wicketkeeper'],
  'Kho-Kho': ['Chaser', 'Runner', 'All-Rounder'],
  Badminton: ['Singles', 'Doubles'],
  Volleyball: ['Setter', 'Outside Hitter', 'Libero', 'Middle Blocker'],
};

export const INITIAL_ATHLETES = [
  {
    id: 'ath-1',
    name: 'Kiran Gowda',
    ageGroup: 'Under-19',
    age: 18,
    district: 'Mandya',
    village: 'Maddur',
    sport: 'Kabaddi',
    position: 'Raider',
    phone: '+91 98450 11223',
    consentForContact: true,
    bio: 'State-level rural kabaddi raider with 3 years of inter-taluk tournament experience.',
    videos: [
      {
        id: 'v1',
        title: 'District Semi-Final Raid Highlights',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        type: 'Match Highlights',
      },
    ],
    achievements: [
      { id: 'a1', title: 'Mandya District Kabaddi Gold Medal', year: '2025', level: 'District' },
      { id: 'a2', title: 'Best Raider Award - Rural Cup', year: '2024', level: 'Taluk' },
    ],
  },
  {
    id: 'ath-2',
    name: 'Meghana Patil',
    ageGroup: 'Under-17',
    age: 16,
    district: 'Belagavi',
    village: 'Gokak',
    sport: 'Athletics',
    position: '100m / 200m Sprint',
    phone: '+91 97410 44556',
    consentForContact: true,
    bio: 'Sprinter clocking 12.4s in 100m on clay tracks; seeking synthetic track coaching.',
    videos: [
      {
        id: 'v2',
        title: '100m Sprint Practice Trial',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        type: 'Practice Clip',
      },
    ],
    achievements: [
      { id: 'a3', title: 'North Karnataka Inter-School 100m Silver', year: '2025', level: 'Zonal' },
    ],
  },
  {
    id: 'ath-3',
    name: 'Aravind Naik',
    ageGroup: 'Under-19',
    age: 18,
    district: 'Tumakuru',
    village: 'Sira',
    sport: 'Cricket',
    position: 'Fast Bowler',
    phone: '+91 99001 77889',
    consentForContact: true,
    bio: 'Right-arm medium-fast bowler consistently bowling 128+ km/h in local tennis & leather ball leagues.',
    videos: [],
    achievements: [
      { id: 'a4', title: 'Tumakuru Rural League Leading Wicket-Taker', year: '2025', level: 'District' },
    ],
  },
  {
    id: 'ath-4',
    name: 'Divya Ramesh',
    ageGroup: 'Under-17',
    age: 15,
    district: 'Ramanagara',
    village: 'Channapatna',
    sport: 'Kho-Kho',
    position: 'All-Rounder',
    phone: '+91 96112 33445',
    consentForContact: true,
    bio: 'Agile chaser and runner representing Ramanagara school zone.',
    videos: [],
    achievements: [
      { id: 'a5', title: 'State Rural Games Participation Certificate', year: '2025', level: 'State' },
    ],
  },
];