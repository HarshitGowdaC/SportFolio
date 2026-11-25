import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SearchIcon from '@mui/icons-material/Search';
import VideocamIcon from '@mui/icons-material/Videocam';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { Link as RouterLink } from 'react-router-dom';
import VideoBackground from '../components/VideoBackground';
import { SPORTS } from '../data/mockAthletes';
import { useAppContext } from '../context/AppContext';

const features = [
  {
    icon: <PersonAddIcon color="primary" sx={{ fontSize: 38 }} />,
    title: 'Your Athletic Resume',
    description:
      'Build a structured sports profile with your discipline, age category, location, playing position, and career bio in minutes.',
  },
  {
    icon: <VideocamIcon color="primary" sx={{ fontSize: 38 }} />,
    title: 'Skill Videos & Achievements',
    description:
      'Showcase practice clips, match highlights, tournament medals, and personal bests all in one verified portfolio.',
  },
  {
    icon: <VerifiedUserIcon color="primary" sx={{ fontSize: 38 }} />,
    title: 'Direct Scout Discovery',
    description:
      'Coaches, academies, and selectors filter talent by sport, location, and category, then send consent-based trial invites.',
  },
];

export default function HomePage() {
  const { athletes } = useAppContext();
  const totalDisplayed = 100 + Math.max(0, athletes.length - 4);

  return (
    <Box>
      {/* Hero Section with 3D Trophy Video Background */}
      <VideoBackground minHeight="82vh">
        <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 }, color: 'white' }}>
          <Chip
            label="Discovering Potential Beyond Geography"
            sx={{
              bgcolor: 'rgba(198, 167, 94, 0.22)',
              color: '#E8DCC8',
              border: '1px solid #C6A75E',
              fontWeight: 600,
              mb: 2.5,
            }}
          />
          <Typography
            variant="h2"
            fontWeight={800}
            sx={{
              fontSize: { xs: '2.1rem', sm: '3rem', md: '3.6rem' },
              lineHeight: 1.15,
              maxWidth: 780,
              mb: 2,
            }}
          >
            The Professional Network for Athletes &amp; Scouts
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: '#E8DCC8',
              fontWeight: 400,
              maxWidth: 660,
              mb: 4,
              lineHeight: 1.6,
            }}
          >
            Connecting talented athletes everywhere with coaches, academies,
            and selectors through verified sports portfolios and skill videos.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              color="secondary"
              startIcon={<PersonAddIcon />}
              sx={{ py: 1.5, px: 3.5, fontSize: '1rem' }}
            >
              Register as Athlete
            </Button>
            <Button
              component={RouterLink}
              to="/discover"
              variant="outlined"
              size="large"
              startIcon={<SearchIcon />}
              sx={{
                py: 1.5,
                px: 3.5,
                fontSize: '1rem',
                color: '#E8DCC8',
                borderColor: '#C6A75E',
                '&:hover': {
                  borderColor: '#FFFFFF',
                  bgcolor: 'rgba(198, 167, 94, 0.15)',
                },
              }}
            >
              Discover Talent (Scouts)
            </Button>
          </Stack>

          <Stack direction="row" spacing={4} sx={{ mt: 5, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="h4" fontWeight={700} color="secondary.main">
                {totalDisplayed}+
              </Typography>
              <Typography variant="body2" sx={{ color: '#E8DCC8' }}>
                Registered Athletes
              </Typography>
            </Box>
            <Box>
              <Typography variant="h4" fontWeight={700} color="secondary.main">
                All Sports
              </Typography>
              <Typography variant="body2" sx={{ color: '#E8DCC8' }}>
                Open to Every Discipline
              </Typography>
            </Box>
            <Box>
              <Typography variant="h4" fontWeight={700} color="secondary.main">
                Free
              </Typography>
              <Typography variant="body2" sx={{ color: '#E8DCC8' }}>
                Zero-Cost Athlete Access
              </Typography>
            </Box>
          </Stack>
        </Container>
      </VideoBackground>

      {/* Core Modules Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" align="center" gutterBottom>
          How SportFolio Works
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          align="center"
          sx={{ maxWidth: 620, mx: 'auto', mb: 5 }}
        >
          Built for athletes, coaches, and scouts—accessible across smartphones,
          tablets, and desktops anywhere.
        </Typography>

        <Grid container spacing={3}>
          {features.map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Card elevation={1} sx={{ height: '100%', p: 1 }}>
                <CardContent>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Popular Sports Banner in Warm Beige */}
        <Box
          sx={{
            mt: 7,
            p: 4,
            borderRadius: 3,
            bgcolor: '#E8DCC8',
            textAlign: 'center',
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            alignItems="center"
            sx={{ mb: 2 }}
          >
            <EmojiEventsIcon color="primary" />
            <Typography variant="h6" fontWeight={700} color="primary.main">
              Popular Sports (and any other discipline)
            </Typography>
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            flexWrap="wrap"
            useFlexGap
          >
            {SPORTS.map((sport) => (
              <Chip
                key={sport}
                label={sport}
                component={RouterLink}
                to={`/discover?sport=${encodeURIComponent(sport)}`}
                clickable
                sx={{
                  fontWeight: 600,
                  bgcolor: '#FFFFFF',
                  color: '#1F2A44',
                  border: '1px solid #C6A75E',
                  '&:hover': {
                    bgcolor: '#1F2A44',
                    color: '#FFFFFF',
                  },
                }}
              />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}