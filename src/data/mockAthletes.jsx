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

export const STATES_AND_DISTRICTS = {
  'Andhra Pradesh': ['Anantapur', 'Chittoor', 'Guntur', 'Krishna', 'Kurnool', 'Visakhapatnam', 'Vijayawada', 'Tirupati'],
  'Assam': ['Kamrup Metropolitan', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Silchar', 'Tinsukia'],
  'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia'],
  'Chhattisgarh': ['Raipur', 'Bilaspur', 'Durg', 'Korba', 'Jagdalpur'],
  'Delhi': ['Central Delhi', 'East Delhi', 'New Delhi', 'North Delhi', 'South Delhi', 'West Delhi'],
  'Goa': ['North Goa', 'South Goa'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Gandhinagar', 'Jamnagar'],
  'Haryana': ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Rohtak', 'Karnal', 'Sonipat'],
  'Himachal Pradesh': ['Shimla', 'Kangra', 'Mandi', 'Solan', 'Kullu'],
  'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
  'Karnataka': ['Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Mandya', 'Tumakuru', 'Belagavi', 'Mangaluru', 'Hubballi-Dharwad', 'Hassan', 'Kolar', 'Shivamogga', 'Udupi'],
  'Kerala': ['Thiruvananthapuram', 'Kochi (Ernakulam)', 'Kozhikode', 'Thrissur', 'Kannur', 'Kollam', 'Palakkad'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar'],
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Kolhapur', 'Aurangabad', 'Solapur'],
  'Manipur': ['Imphal West', 'Imphal East', 'Thoubal', 'Bishnupur', 'Churachandpur'],
  'Odisha': ['Khordha (Bhubaneswar)', 'Cuttack', 'Sundargarh', 'Puri', 'Sambalpur', 'Rourkela'],
  'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Mohali', 'Bathinda'],
  'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Erode', 'Vellore'],
  'Telangana': ['Hyderabad', 'Rangareddy', 'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam'],
  'Uttar Pradesh': ['Lucknow', 'Noida (Gautam Buddha Nagar)', 'Ghaziabad', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Meerut'],
  'Uttarakhand': ['Dehradun', 'Haridwar', 'Nainital', 'Udham Singh Nagar'],
  'West Bengal': ['Kolkata', 'Howrah', 'North 24 Parganas', 'Darjeeling', 'Siliguri', 'Paschim Bardhaman'],
};

export const STATES = Object.keys(STATES_AND_DISTRICTS);

export const DISTRICTS = Array.from(
  new Set(Object.values(STATES_AND_DISTRICTS).flat())
);

export const POSITIONS_BY_SPORT = {
  Athletics: ['100m / 200m Sprint', '400m / 800m', 'Long Jump', 'Javelin Throw'],
  Kabaddi: ['Raider', 'Left Corner', 'Right Corner', 'Right Cover','Left Cover', 'All-Rounder'],
  Football: ['Striker', 'Midfielder', 'Defender', 'Goalkeeper'],
  Cricket: ['Left hand Batsman', 'Right hand Batsman', 'Left Arm Fast Bowler','Right Arm Fast Bowler', 'Off Spin Bowler','Leg Spin Bowler', 'Wicketkeeper Batsman'],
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
    state: 'Karnataka',
    district: 'Mandya',
    village: 'Maddur',
    sport: 'Kabaddi',
    position: 'Raider',
    phone: '+91 98450 11223',
    consentForContact: true,
    bio: 'State-level kabaddi raider with 3 years of inter-district tournament experience.',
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
      { id: 'a2', title: 'Best Raider Award - State Cup', year: '2024', level: 'State' },
    ],
  },
  {
    id: 'ath-2',
    name: 'Meghana Patil',
    ageGroup: 'Under-17',
    age: 16,
    state: 'Karnataka',
    district: 'Belagavi',
    village: 'Belagavi City',
    sport: 'Athletics',
    position: '100m / 200m Sprint',
    phone: '+91 97410 44556',
    consentForContact: true,
    bio: 'Sprinter clocking 12.4s in 100m; looking for national-level track coaching.',
    videos: [
      {
        id: 'v2',
        title: '100m Sprint Practice Trial',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        type: 'Practice Clip',
      },
    ],
    achievements: [
      { id: 'a3', title: 'Inter-School 100m Zonal Silver', year: '2025', level: 'Zonal' },
    ],
  },
  {
    id: 'ath-3',
    name: 'Aravind Naik',
    ageGroup: 'Under-19',
    age: 18,
    state: 'Maharashtra',
    district: 'Pune',
    village: 'Kothrud',
    sport: 'Cricket',
    position: 'Fast Bowler',
    phone: '+91 99001 77889',
    consentForContact: true,
    bio: 'Right-arm medium-fast bowler consistently clocking 128+ km/h in club leagues.',
    videos: [],
    achievements: [
      { id: 'a4', title: 'Pune Club League Leading Wicket-Taker', year: '2025', level: 'District' },
    ],
  },
  {
    id: 'ath-4',
    name: 'Divya Ramesh',
    ageGroup: 'Under-17',
    age: 15,
    state: 'Tamil Nadu',
    district: 'Chennai',
    village: 'Adyar',
    sport: 'Badminton',
    position: 'Singles',
    phone: '+91 96112 33445',
    consentForContact: true,
    bio: 'Aggressive singles player competing in state junior ranking tournaments.',
    videos: [],
    achievements: [
      { id: 'a5', title: 'State Junior Ranking Quarter-Finalist', year: '2025', level: 'State' },
    ],
  },
];