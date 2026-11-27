import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  FormControlLabel,
  Checkbox,
  Alert,
  Stack,
  Avatar,
  Chip,
} from '@mui/material';
import SportsHandballIcon from '@mui/icons-material/SportsHandball';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import VerifiedIcon from '@mui/icons-material/Verified';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SPORTS,
  AGE_GROUPS,
  STATES,
  STATES_AND_DISTRICTS,
  POSITIONS_BY_SPORT,
} from '../data/mockAthletes';
import { useAppContext } from '../context/AppContext';

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    color: '#FFFFFF',
    bgcolor: 'rgba(13, 19, 34, 0.55)',
    borderRadius: 2,
    '& fieldset': { borderColor: 'rgba(198, 167, 94, 0.25)' },
    '&:hover fieldset': { borderColor: 'rgba(198, 167, 94, 0.55)' },
    '&.Mui-focused fieldset': { borderColor: '#C6A75E' },
  },
  '& .MuiInputLabel-root': { color: 'rgba(232, 220, 200, 0.72)' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#C6A75E' },
  '& .MuiSelect-icon': { color: '#C6A75E' },
};

const serifAccentSx = {
  fontFamily: '"Instrument Serif", serif',
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: '1.15em',
  background: 'linear-gradient(135deg, #F3D778 0%, #C6A75E 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

export default function RegisterPage() {
  const [authMode, setAuthMode] = useState('signup');
  const [role, setRole] = useState('athlete');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();
  const { registerPlayer, registerScout, loginWithCredentials } = useAppContext();

  const [athleteForm, setAthleteForm] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    ageGroup: 'Under-19',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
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

  const [scoutForm, setScoutForm] = useState({
    name: '',
    email: '',
    password: '',
    academy: '',
    title: 'Talent Scout',
    contact: '',
  });

  const [signInForm, setSignInForm] = useState({
    email: '',
    password: '',
  });

  const handleStateChange = (newState) => {
    const districtsForState = STATES_AND_DISTRICTS[newState] || [];
    setAthleteForm((prev) => ({
      ...prev,
      state: newState,
      district: districtsForState[0] || '',
    }));
  };

  const handleSportChange = (sport) => {
    const defaultPos = sport === 'Other' ? '' : POSITIONS_BY_SPORT[sport]?.[0] || '';
    setAthleteForm((prev) => ({ ...prev, sport, position: defaultPos }));
  };

  const handleAthleteSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    const finalSport =
      athleteForm.sport === 'Other' ? customSport.trim() : athleteForm.sport;

    if (
      !athleteForm.name.trim() ||
      !athleteForm.email.trim() ||
      athleteForm.password.length < 6 ||
      !athleteForm.age ||
      !athleteForm.village.trim() ||
      !athleteForm.phone.trim() ||
      !finalSport
    ) {
      setError('Please complete all required fields and use a password of at least 6 characters.');
      return;
    }

    const res = registerPlayer({
      ...athleteForm,
      sport: finalSport,
      age: Number(athleteForm.age),
    });

    if (!res.ok) {
      setError(res.error);
      return;
    }

    setSignInForm({ email: res.email, password: '' });
    setSuccessMsg('Athlete account created! Sign in with your email and password to continue.');
    setAuthMode('signin');
  };

  const handleScoutSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (
      !scoutForm.name.trim() ||
      !scoutForm.academy.trim() ||
      !scoutForm.email.trim() ||
      scoutForm.password.length < 6
    ) {
      setError('Please enter your name, organisation, email, and a password (min 6 characters).');
      return;
    }

    const res = registerScout(scoutForm);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    setSignInForm({ email: res.email, password: '' });
    setSuccessMsg('Scout account created! Sign in with your credentials to enter the directory.');
    setAuthMode('signin');
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!signInForm.email.trim() || !signInForm.password) {
      setError('Please enter both your email and password.');
      return;
    }

    const res = loginWithCredentials(signInForm.email, signInForm.password);
    if (!res.ok) {
      setError(res.error);
      return;
    }

    if (res.user.role === 'scout') {
      navigate('/discover');
    } else {
      navigate('/dashboard');
    }
  };

  const availableDistricts = STATES_AND_DISTRICTS[athleteForm.state] || [];
  const previewSport =
    athleteForm.sport === 'Other'
      ? customSport || 'Custom Sport'
      : athleteForm.sport;

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', color: '#FFFFFF', py: { xs: 2.5, md: 5 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: '0.9fr 1.25fr' },
            gap: { xs: 3, lg: 4 },
            alignItems: 'start',
          }}
        >
          {/* LEFT: Editorial Brand + Desktop Live Card Preview */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{ minWidth: 0 }}
          >
            <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 2 }}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  bgcolor: '#C6A75E',
                  boxShadow: '0 0 12px #C6A75E',
                }}
              />
              <Typography
                variant="caption"
                sx={{ color: '#E8DCC8', fontWeight: 600, letterSpacing: '0.16em' }}
              >
                {role === 'athlete' ? 'ATHLETE ONBOARDING' : 'SCOUT & ORGANISATION ACCESS'}
              </Typography>
            </Stack>

            <Typography variant="h2" sx={{ mb: 1.5 }}>
              {role === 'athlete' ? (
                <>
                  Step onto the{' '}
                  <Box component="span" sx={serifAccentSx}>
                    Stage.
                  </Box>
                </>
              ) : (
                <>
                  Discover your next{' '}
                  <Box component="span" sx={serifAccentSx}>
                    Star.
                  </Box>
                </>
              )}
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: 'rgba(232, 220, 200, 0.78)', mb: { xs: 0, lg: 4 }, lineHeight: 1.7 }}
            >
              {role === 'athlete'
                ? 'Your profile is free forever. Add your sport, highlight clips, and achievements so scouts can find you.'
                : 'Access verified athlete portfolios, filter by discipline or state, and send consent-first trial invitations.'}
            </Typography>

            {/* Live Card Preview (Desktop Only so Mobile Form stays at top) */}
            <Box
              sx={{
                display: { xs: 'none', lg: 'block' },
                p: 3,
                borderRadius: 4,
                bgcolor: 'rgba(13, 19, 34, 0.72)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(198, 167, 94, 0.28)',
              }}
            >
              <Typography
                variant="caption"
                sx={{ color: '#C6A75E', fontWeight: 700, letterSpacing: '0.12em', display: 'block', mb: 2 }}
              >
                LIVE PROFILE PREVIEW
              </Typography>

              {role === 'athlete' ? (
                <>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 52,
                        height: 52,
                        bgcolor: '#C6A75E',
                        color: '#1F2A44',
                        fontWeight: 800,
                      }}
                    >
                      {(athleteForm.name || 'A').charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Stack direction="row" spacing={0.8} alignItems="center">
                        <Typography variant="h6" fontWeight={700} noWrap>
                          {athleteForm.name || 'Your Name'}
                        </Typography>
                        <VerifiedIcon sx={{ color: '#C6A75E', fontSize: 18 }} />
                      </Stack>
                      <Typography variant="body2" sx={{ color: '#E8DCC8' }} noWrap>
                        {previewSport} • {athleteForm.position || 'Position'}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
                    <Chip
                      size="small"
                      label={athleteForm.ageGroup}
                      sx={{ bgcolor: 'rgba(198,167,94,0.18)', color: '#C6A75E', fontWeight: 600 }}
                    />
                    <Chip
                      size="small"
                      icon={<LocationOnIcon sx={{ color: '#E8DCC8 !important', fontSize: 15 }} />}
                      label={`${athleteForm.village || 'City / Town'}, ${athleteForm.district}, ${athleteForm.state}`}
                      sx={{ maxWidth: '100%', bgcolor: 'rgba(232,220,200,0.1)', color: '#E8DCC8' }}
                    />
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'rgba(232,220,200,0.72)' }}>
                    {athleteForm.bio || 'Your sporting bio will appear here for coaches and scouts.'}
                  </Typography>
                </>
              ) : (
                <>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 52,
                        height: 52,
                        bgcolor: '#1F2A44',
                        border: '1px solid #C6A75E',
                        color: '#C6A75E',
                        fontWeight: 800,
                      }}
                    >
                      {(scoutForm.name || 'S').charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight={700}>
                        {scoutForm.name || 'Coach / Scout Name'}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#C6A75E' }}>
                        {scoutForm.title} • {scoutForm.academy || 'Academy / Organisation'}
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="body2" sx={{ color: 'rgba(232,220,200,0.72)' }}>
                    Verified scout credentials unlock full player search, shortlisting, and trial invitations.
                  </Typography>
                </>
              )}
            </Box>
          </motion.div>

          {/* RIGHT: Frosted Glass Auth Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ minWidth: 0 }}
          >
            <Box
              sx={{
                p: { xs: 2.5, sm: 3.5, md: 4.5 },
                borderRadius: 4,
                bgcolor: 'rgba(13, 19, 34, 0.78)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(198, 167, 94, 0.28)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
                width: '100%',
              }}
            >
              {/* Auth Mode Switch + Role Pills */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
                sx={{ mb: 3.5 }}
              >
                <Box
                  sx={{
                    display: 'inline-flex',
                    width: 'fit-content',
                    p: 0.5,
                    borderRadius: 999,
                    bgcolor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(198,167,94,0.2)',
                  }}
                >
                  {['signup', 'signin'].map((mode) => {
                    const active = authMode === mode;
                    return (
                      <Button
                        key={mode}
                        size="small"
                        onClick={() => {
                          setAuthMode(mode);
                          setError('');
                        }}
                        sx={{
                          borderRadius: 999,
                          px: 2.2,
                          color: active ? '#1F2A44' : '#E8DCC8',
                          bgcolor: active ? '#C6A75E' : 'transparent',
                          fontWeight: 700,
                          '&:hover': {
                            bgcolor: active ? '#D4B66E' : 'rgba(255,255,255,0.08)',
                          },
                        }}
                      >
                        {mode === 'signup' ? 'Sign Up' : 'Sign In'}
                      </Button>
                    );
                  })}
                </Box>

                {authMode === 'signup' && (
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Button
                      size="small"
                      startIcon={<SportsHandballIcon />}
                      onClick={() => {
                        setRole('athlete');
                        setError('');
                      }}
                      variant={role === 'athlete' ? 'outlined' : 'text'}
                      sx={{
                        borderRadius: 999,
                        borderColor: '#C6A75E',
                        color: role === 'athlete' ? '#C6A75E' : 'rgba(232,220,200,0.65)',
                      }}
                    >
                      Athlete
                    </Button>
                    <Button
                      size="small"
                      startIcon={<ManageSearchIcon />}
                      onClick={() => {
                        setRole('scout');
                        setError('');
                      }}
                      variant={role === 'scout' ? 'outlined' : 'text'}
                      sx={{
                        borderRadius: 999,
                        borderColor: '#C6A75E',
                        color: role === 'scout' ? '#C6A75E' : 'rgba(232,220,200,0.65)',
                      }}
                    >
                      Scout / Org
                    </Button>
                  </Stack>
                )}
              </Stack>

              {successMsg && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                  {successMsg}
                </Alert>
              )}

              {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              <AnimatePresence mode="wait">
                {authMode === 'signin' ? (
                  <motion.form
                    key="signin"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSignInSubmit}
                  >
                    <Stack spacing={2.5}>
                      <TextField
                        fullWidth
                        required
                        type="email"
                        label="Email Address"
                        value={signInForm.email}
                        onChange={(e) =>
                          setSignInForm({ ...signInForm, email: e.target.value })
                        }
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        type="password"
                        label="Password"
                        value={signInForm.password}
                        onChange={(e) =>
                          setSignInForm({ ...signInForm, password: e.target.value })
                        }
                        sx={fieldSx}
                      />
                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ py: 1.5, fontWeight: 700 }}
                      >
                        Sign In
                      </Button>
                      <Typography variant="caption" sx={{ color: 'rgba(232,220,200,0.58)' }}>
                        Demo accounts — Athlete: <strong>kiran@sportfolio.in</strong> • Scout:{' '}
                        <strong>scout@sportfolio.in</strong> (password: <strong>password123</strong>)
                      </Typography>
                    </Stack>
                  </motion.form>
                ) : role === 'athlete' ? (
                  <motion.form
                    key="signup-athlete"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleAthleteSubmit}
                  >
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr' },
                        gap: 2.2,
                      }}
                    >
                      <TextField
                        fullWidth
                        required
                        label="Full Name"
                        value={athleteForm.name}
                        onChange={(e) => setAthleteForm({ ...athleteForm, name: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        type="number"
                        label="Age"
                        inputProps={{ min: 8, max: 45 }}
                        value={athleteForm.age}
                        onChange={(e) => setAthleteForm({ ...athleteForm, age: e.target.value })}
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        required
                        type="email"
                        label="Email Address"
                        value={athleteForm.email}
                        onChange={(e) => setAthleteForm({ ...athleteForm, email: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        type="password"
                        label="Password (min 6 chars)"
                        value={athleteForm.password}
                        onChange={(e) => setAthleteForm({ ...athleteForm, password: e.target.value })}
                        sx={fieldSx}
                      />

                      <TextField
                        select
                        fullWidth
                        label="Age Category"
                        value={athleteForm.ageGroup}
                        onChange={(e) => setAthleteForm({ ...athleteForm, ageGroup: e.target.value })}
                        sx={fieldSx}
                      >
                        {AGE_GROUPS.map((grp) => (
                          <MenuItem key={grp} value={grp}>
                            {grp}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        select
                        fullWidth
                        label="State"
                        value={athleteForm.state}
                        onChange={(e) => handleStateChange(e.target.value)}
                        sx={fieldSx}
                      >
                        {STATES.map((st) => (
                          <MenuItem key={st} value={st}>
                            {st}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        select
                        fullWidth
                        label="District"
                        value={athleteForm.district}
                        onChange={(e) => setAthleteForm({ ...athleteForm, district: e.target.value })}
                        sx={fieldSx}
                      >
                        {availableDistricts.map((d) => (
                          <MenuItem key={d} value={d}>
                            {d}
                          </MenuItem>
                        ))}
                      </TextField>

                      <TextField
                        fullWidth
                        required
                        label="City / Town / Area"
                        value={athleteForm.village}
                        onChange={(e) => setAthleteForm({ ...athleteForm, village: e.target.value })}
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        required
                        label="Phone / WhatsApp"
                        placeholder="+91 98765 43210"
                        value={athleteForm.phone}
                        onChange={(e) => setAthleteForm({ ...athleteForm, phone: e.target.value })}
                        sx={fieldSx}
                      />

                      <TextField
                        select
                        fullWidth
                        label="Primary Sport"
                        value={athleteForm.sport}
                        onChange={(e) => handleSportChange(e.target.value)}
                        sx={fieldSx}
                      >
                        {SPORTS.map((s) => (
                          <MenuItem key={s} value={s}>
                            {s}
                          </MenuItem>
                        ))}
                        <MenuItem value="Other">Other (Specify)</MenuItem>
                      </TextField>

                      {athleteForm.sport === 'Other' ? (
                        <TextField
                          fullWidth
                          required
                          label="Enter Your Sport"
                          value={customSport}
                          onChange={(e) => setCustomSport(e.target.value)}
                          sx={fieldSx}
                        />
                      ) : (
                        <TextField
                          select
                          fullWidth
                          label="Playing Position / Event"
                          value={athleteForm.position}
                          onChange={(e) => setAthleteForm({ ...athleteForm, position: e.target.value })}
                          sx={fieldSx}
                        >
                          {(POSITIONS_BY_SPORT[athleteForm.sport] || []).map((pos) => (
                            <MenuItem key={pos} value={pos}>
                              {pos}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}

                      {athleteForm.sport === 'Other' && (
                        <TextField
                          fullWidth
                          label="Playing Position / Event"
                          value={athleteForm.position}
                          onChange={(e) => setAthleteForm({ ...athleteForm, position: e.target.value })}
                          sx={fieldSx}
                        />
                      )}

                      <TextField
                        fullWidth
                        label="Skill Video Link (Optional)"
                        placeholder="YouTube or Drive link"
                        value={athleteForm.videoUrl}
                        onChange={(e) => setAthleteForm({ ...athleteForm, videoUrl: e.target.value })}
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        label="Top Achievement (Optional)"
                        placeholder="e.g., State Gold Medal 2025"
                        value={athleteForm.achievementTitle}
                        onChange={(e) =>
                          setAthleteForm({ ...athleteForm, achievementTitle: e.target.value })
                        }
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        label="Short Sporting Bio"
                        value={athleteForm.bio}
                        onChange={(e) => setAthleteForm({ ...athleteForm, bio: e.target.value })}
                        sx={{ ...fieldSx, gridColumn: { sm: '1 / -1' } }}
                      />

                      <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={athleteForm.consentForContact}
                              onChange={(e) =>
                                setAthleteForm({ ...athleteForm, consentForContact: e.target.checked })
                              }
                              sx={{ color: '#C6A75E', '&.Mui-checked': { color: '#C6A75E' } }}
                            />
                          }
                          label={
                            <Typography variant="body2" sx={{ color: 'rgba(232,220,200,0.85)' }}>
                              I consent to verified coaches & scouts contacting me for trials.
                            </Typography>
                          }
                        />
                      </Box>

                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ gridColumn: { sm: '1 / -1' }, py: 1.5, fontWeight: 700 }}
                      >
                        Create Athlete Account
                      </Button>
                    </Box>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup-scout"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleScoutSubmit}
                  >
                    <Stack spacing={2.2}>
                      <TextField
                        fullWidth
                        required
                        label="Coach / Scout Full Name"
                        value={scoutForm.name}
                        onChange={(e) => setScoutForm({ ...scoutForm, name: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        type="email"
                        label="Work Email Address"
                        value={scoutForm.email}
                        onChange={(e) => setScoutForm({ ...scoutForm, email: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        type="password"
                        label="Password (min 6 chars)"
                        value={scoutForm.password}
                        onChange={(e) => setScoutForm({ ...scoutForm, password: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        fullWidth
                        required
                        label="Academy / Club / Organisation"
                        placeholder="e.g., Bengaluru Football Academy"
                        value={scoutForm.academy}
                        onChange={(e) => setScoutForm({ ...scoutForm, academy: e.target.value })}
                        sx={fieldSx}
                      />
                      <TextField
                        select
                        fullWidth
                        label="Role"
                        value={scoutForm.title}
                        onChange={(e) => setScoutForm({ ...scoutForm, title: e.target.value })}
                        sx={fieldSx}
                      >
                        {['Talent Scout', 'Head Coach', 'Academy Director', 'Sports Selector'].map(
                          (r) => (
                            <MenuItem key={r} value={r}>
                              {r}
                            </MenuItem>
                          )
                        )}
                      </TextField>
                      <Button
                        type="submit"
                        variant="contained"
                        color="secondary"
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        sx={{ py: 1.5, fontWeight: 700 }}
                      >
                        Create Scout Account
                      </Button>
                    </Stack>
                  </motion.form>
                )}
              </AnimatePresence>
            </Box>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}