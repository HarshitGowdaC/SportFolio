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
