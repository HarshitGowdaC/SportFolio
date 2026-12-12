import { useState, useMemo, useEffect } from 'react';
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Button,
  Avatar,
  Chip,
  Stack,
  Box,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VideocamIcon from '@mui/icons-material/Videocam';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ClearIcon from '@mui/icons-material/Clear';
import VerifiedIcon from '@mui/icons-material/Verified';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  SPORTS,
  AGE_GROUPS,
  STATES,
  STATES_AND_DISTRICTS,
  DISTRICTS,
} from '../data/sportCatalog';
import { useAppContext } from '../context/useAppContext';
import Interactive3DBackground from '../components/Interactive3DBackground';
import SpotlightCard from '../components/SpotlightCard';

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    color: 'var(--sf-ink)',
    bgcolor: 'rgb(var(--sf-paper-rgb) / 0.55)',
    borderRadius: 2,
    '& fieldset': { borderColor: 'rgba(198, 167, 94, 0.25)' },
    '&:hover fieldset': { borderColor: 'rgba(198, 167, 94, 0.55)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--sf-accent)' },
  },
  '& .MuiInputLabel-root': { color: 'var(--sf-muted)' },
  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--sf-accent)' },
  '& .MuiSelect-icon': { color: 'var(--sf-accent)' },
};

const serifAccentSx = {
  fontFamily: '"Instrument Serif", serif',
  fontStyle: 'italic',
  fontWeight: 400,
  fontSize: '1.15em',
  background: 'linear-gradient(135deg, var(--sf-accent-bright) 0%, var(--sf-accent) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

export default function DiscoverPage() {
  const { athletes, shortlist, toggleShortlist } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState(
    searchParams.get('sport') || 'All'
  );
  const [selectedState, setSelectedState] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('All');

  useEffect(() => {
    const sportFromUrl = searchParams.get('sport');
    if (sportFromUrl) setSelectedSport(sportFromUrl);
  }, [searchParams]);

  const allSportsOptions = useMemo(() => {
    const custom = athletes.map((a) => a.sport).filter(Boolean);
    return Array.from(new Set([...SPORTS, ...custom]));
  }, [athletes]);

  const districtOptions = useMemo(() => {
    if (selectedState === 'All') return DISTRICTS;
    return STATES_AND_DISTRICTS[selectedState] || [];
  }, [selectedState]);

  const handleStateChange = (newState) => {
    setSelectedState(newState);
    setSelectedDistrict('All');
  };

  const filteredAthletes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return athletes.filter((a) => {
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.sport.toLowerCase().includes(q) ||
        (a.position || '').toLowerCase().includes(q) ||
        (a.village || '').toLowerCase().includes(q) ||
        (a.district || '').toLowerCase().includes(q) ||
        (a.state || '').toLowerCase().includes(q);

      const matchesSport =
        selectedSport === 'All' ||
        a.sport.toLowerCase() === selectedSport.toLowerCase();

      const matchesState =
        selectedState === 'All' || a.state === selectedState;

      const matchesDistrict =
        selectedDistrict === 'All' || a.district === selectedDistrict;

      const matchesAge =
        selectedAgeGroup === 'All' || a.ageGroup === selectedAgeGroup;

      return (
        matchesQuery &&
        matchesSport &&
        matchesState &&
        matchesDistrict &&
        matchesAge
      );
    });
  }, [
    athletes,
    query,
    selectedSport,
    selectedState,
    selectedDistrict,
    selectedAgeGroup,
  ]);

  const handleClear = () => {
    setQuery('');
    setSelectedSport('All');
    setSelectedState('All');
    setSelectedDistrict('All');
    setSelectedAgeGroup('All');
    setSearchParams({});
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', color: 'var(--sf-ink)', py: 5 }}>
      <Interactive3DBackground />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 1.5 }}>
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
              sx={{ color: 'var(--sf-copy)', fontWeight: 600, letterSpacing: '0.16em' }}
            >
              SCOUTING DIRECTORY
            </Typography>
          </Stack>
          <Typography variant="h2" sx={{ mb: 1 }}>
            Discover{' '}
            <Box component="span" sx={serifAccentSx}>
              Talent.
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: 'var(--sf-soft-copy)' }}>
            Filter verified athlete portfolios by sport, state, district, and age category.
          </Typography>
        </Box>

        {/* Frosted Glass Search & Filter Bar */}
        <Box
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 4,
            bgcolor: 'rgb(var(--sf-paper-rgb) / 0.74)',
            backdropFilter: 'blur(22px)',
            border: '1px solid rgba(198, 167, 94, 0.25)',
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: '2fr 1.2fr 1.2fr 1.2fr 1fr auto',
              },
              gap: 2,
              alignItems: 'center',
            }}
          >
            <TextField
              fullWidth
              placeholder="Search name, sport, position, city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={fieldSx}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'var(--sf-accent)' }} />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              select
              fullWidth
              label="Sport"
              value={selectedSport}
              onChange={(e) => setSelectedSport(e.target.value)}
              sx={fieldSx}
            >
              <MenuItem value="All">All Sports</MenuItem>
              {allSportsOptions.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              label="State"
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              sx={fieldSx}
            >
              <MenuItem value="All">All States</MenuItem>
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
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              sx={fieldSx}
            >
              <MenuItem value="All">All Districts</MenuItem>
              {districtOptions.map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              label="Age"
              value={selectedAgeGroup}
              onChange={(e) => setSelectedAgeGroup(e.target.value)}
              sx={fieldSx}
            >
              <MenuItem value="All">All Ages</MenuItem>
              {AGE_GROUPS.map((grp) => (
                <MenuItem key={grp} value={grp}>
                  {grp}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="outlined"
              color="secondary"
              onClick={handleClear}
              startIcon={<ClearIcon />}
              sx={{ height: 54, px: 2.5, borderRadius: 2 }}
            >
              Reset
            </Button>
          </Box>
        </Box>

        <Typography variant="caption" sx={{ color: 'var(--sf-accent)', fontWeight: 700, letterSpacing: '0.08em', display: 'block', mb: 2.5 }}>
          SHOWING {filteredAthletes.length} OF {athletes.length} VERIFIED PROFILES
        </Typography>

        {filteredAthletes.length === 0 ? (
          <SpotlightCard dark sx={{ textAlign: 'center', py: 6 }}>
            <Typography variant="h5" gutterBottom>
              {athletes.length ? 'No matching athletes found' : 'No athlete profiles yet'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mb: 3 }}>
              {athletes.length
                ? 'Try clearing a filter or searching a different sport or state.'
                : 'Athlete profiles will appear here when athletes register.'}
            </Typography>
            {athletes.length > 0 ? (
              <Button variant="contained" color="secondary" onClick={handleClear}>
                Show All Athletes
              </Button>
            ) : (
              <Button component={RouterLink} to="/register" variant="contained" color="secondary">
                Create an Athlete Profile
              </Button>
            )}
          </SpotlightCard>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)',
              },
              gap: 3,
            }}
          >
            {filteredAthletes.map((athlete, idx) => {
              const isShortlisted = shortlist.includes(athlete.id);
              return (
                <motion.div
                  key={athlete.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.05, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ height: '100%' }}
                >
                  <SpotlightCard dark>
                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                          <Avatar
                            sx={{
                              width: 52,
                              height: 52,
                              bgcolor: '#C6A75E',
                              color: '#1F2A44',
                              fontWeight: 800,
                            }}
                            src={athlete.photoUrl || undefined}
                          >
                            {athlete.name.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box sx={{ minWidth: 0 }}>
                            <Stack direction="row" spacing={0.6} alignItems="center">
                              <Typography variant="h6" fontWeight={700} noWrap>
                                {athlete.name}
                              </Typography>
                              <VerifiedIcon sx={{ color: 'var(--sf-accent)', fontSize: 17 }} />
                            </Stack>
                            <Typography variant="body2" sx={{ color: 'var(--sf-copy)' }} noWrap>
                              {athlete.position || 'Athlete'} • Age {athlete.age}
                            </Typography>
                          </Box>
                        </Stack>

                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
                          <Chip
                            label={athlete.sport}
                            size="small"
                            sx={{ bgcolor: 'rgba(198,167,94,0.2)', color: 'var(--sf-accent)', fontWeight: 700 }}
                          />
                          <Chip
                            label={athlete.ageGroup}
                            size="small"
                            sx={{ bgcolor: 'rgb(var(--sf-copy-rgb) / 0.1)', color: 'var(--sf-copy)' }}
                          />
                        </Stack>

                        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 1.5 }}>
                          <LocationOnIcon fontSize="small" sx={{ color: 'var(--sf-accent)' }} />
                          <Typography variant="body2" sx={{ color: 'var(--sf-soft-copy)' }} noWrap>
                            {athlete.village}, {athlete.district}
                            {athlete.state ? `, ${athlete.state}` : ''}
                          </Typography>
                        </Stack>

                        <Typography
                          variant="body2"
                          sx={{
                            color: 'var(--sf-muted)',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            mb: 2.5,
                            minHeight: 40,
                          }}
                        >
                          {athlete.bio || 'Passionate athlete building a verified sports portfolio.'}
                        </Typography>
                      </Box>

                      <Box>
                        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <VideocamIcon fontSize="small" sx={{ color: 'var(--sf-accent)' }} />
                            <Typography variant="caption" fontWeight={600} color="var(--sf-copy)">
                              {athlete.videos.length} Videos
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            <EmojiEventsIcon fontSize="small" sx={{ color: 'var(--sf-accent)' }} />
                            <Typography variant="caption" fontWeight={600} color="var(--sf-copy)">
                              {athlete.achievements.length} Achievements
                            </Typography>
                          </Stack>
                        </Stack>

                        <Stack direction="row" justifyContent="space-between" spacing={1.5}>
                          <Button
                            size="small"
                            variant={isShortlisted ? 'contained' : 'outlined'}
                            color="secondary"
                            startIcon={isShortlisted ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                            onClick={() => toggleShortlist(athlete.id)}
                            sx={{ borderRadius: 999 }}
                          >
                            {isShortlisted ? 'Saved' : 'Shortlist'}
                          </Button>
                          <Button
                            size="small"
                            component={RouterLink}
                            to={`/athlete/${athlete.id}`}
                            variant="contained"
                            color="secondary"
                            endIcon={<ArrowForwardIcon />}
                            sx={{ borderRadius: 999, fontWeight: 700 }}
                          >
                            View
                          </Button>
                        </Stack>
                      </Box>
                    </Box>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
}
