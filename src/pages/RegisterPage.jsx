import { useState } from 'react';
import {
  Container,
  Paper,
  Tabs,
  Tab,
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  Alert,
} from '@mui/material';
import SportsHandballIcon from '@mui/icons-material/SportsHandball';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import { useNavigate } from 'react-router-dom';
import {
  SPORTS,
  AGE_GROUPS,
  DISTRICTS,
  POSITIONS_BY_SPORT,
} from '../data/mockAthletes';
import { useAppContext } from '../context/AppContext';

export default function RegisterPage() {
  const [tab, setTab] = useState(0); // 0 = Athlete, 1 = Coach/Scout
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { registerPlayer, loginAsScout } = useAppContext();

  // Athlete Form State
  const [athleteForm, setAthleteForm] = useState({
    name: '',
    age: '',
    ageGroup: 'Under-19',
    district: 'Mandya',
    village: '',
    sport: 'Kabaddi',
    position: 'Raider',
    phone: '',
    bio: '',
    videoUrl: '',
    achievementTitle: '',
    consentForContact: true,
  });

  const [customSport, setCustomSport] = useState('');

  // Coach / Scout Form State
  const [scoutForm, setScoutForm] = useState({
    name: '',
    academy: '',
    contact: '',
  });

  const handleSportChange = (sport) => {
    const defaultPos = sport === 'Other' ? '' : POSITIONS_BY_SPORT[sport]?.[0] || '';
    setAthleteForm((prev) => ({ ...prev, sport, position: defaultPos }));
  };

  const handleAthleteSubmit = (e) => {
    e.preventDefault();
    setError('');

    const finalSport =
      athleteForm.sport === 'Other' ? customSport.trim() : athleteForm.sport;

    if (
      !athleteForm.name.trim() ||
      !athleteForm.age ||
      !athleteForm.village.trim() ||
      !athleteForm.phone.trim() ||
      !finalSport
    ) {
      setError('Please fill in your name, age, sport, city/village, and phone number.');
      return;
    }

    registerPlayer({
      ...athleteForm,
      sport: finalSport,
      age: Number(athleteForm.age),
    });
    navigate('/dashboard');
  };

  const handleScoutSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!scoutForm.name.trim() || !scoutForm.academy.trim()) {
      setError('Please enter your name and academy or organization.');
      return;
    }

    loginAsScout(scoutForm.name.trim(), scoutForm.academy.trim());
    navigate('/discover');
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={2} sx={{ p: { xs: 3, md: 4 }, border: '1px solid #E8DCC8' }}>
        <Typography variant="h4" color="primary" gutterBottom>
          Join SportFolio
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Choose your role below to build your athletic portfolio or discover talent as a coach/scout.
        </Typography>

        <Tabs
          value={tab}
          onChange={(_, val) => {
            setTab(val);
            setError('');
          }}
          sx={{
            mb: 3,
            borderBottom: '1px solid #E8DCC8',
            '& .MuiTab-root': { fontWeight: 600, textTransform: 'none' },
          }}
        >
          <Tab icon={<SportsHandballIcon />} iconPosition="start" label="Athlete Registration" />
          <Tab icon={<ManageSearchIcon />} iconPosition="start" label="Coach / Scout Access" />
        </Tabs>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      </Paper>
    </Container>
  );
}