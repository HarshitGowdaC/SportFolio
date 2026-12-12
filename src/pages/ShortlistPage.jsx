import {
  Container,
  Typography,
  Avatar,
  Chip,
  Button,
  Stack,
  Box,
  Divider,
} from '@mui/material';
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove';
import SendIcon from '@mui/icons-material/Send';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import { useAppContext } from '../context/useAppContext';
import Interactive3DBackground from '../components/Interactive3DBackground';
import SpotlightCard from '../components/SpotlightCard';

export default function ShortlistPage() {
  const { athletes, shortlist, toggleShortlist, trialInvites } = useAppContext();
  const shortlistedAthletes = athletes.filter((a) => shortlist.includes(a.id));

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', color: 'var(--sf-ink)', py: 5 }}>
      <Interactive3DBackground />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="overline" sx={{ color: 'var(--sf-accent)', fontWeight: 700, letterSpacing: '0.14em' }}>
            SAVED PROSPECTS
          </Typography>
          <Typography variant="h2" sx={{ mt: 0.5, mb: 1 }}>
            Scout Shortlist ({shortlistedAthletes.length})
          </Typography>
          <Typography variant="body1" sx={{ color: 'var(--sf-soft-copy)' }}>
            Review saved athlete portfolios and track trial invitations you've sent.
          </Typography>
        </Box>

        {shortlistedAthletes.length === 0 ? (
          <SpotlightCard dark sx={{ textAlign: 'center', py: 5, mb: 5 }}>
            <Typography variant="h6" gutterBottom>
              Your shortlist is empty
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mb: 3 }}>
              Browse profiles in Discover Talent and click Shortlist to save athletes here.
            </Typography>
            <Button component={RouterLink} to="/discover" variant="contained" color="secondary">
              Discover Talent
            </Button>
          </SpotlightCard>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 3,
              mb: 6,
            }}
          >
            {shortlistedAthletes.map((athlete) => (
              <SpotlightCard dark key={athlete.id}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Avatar sx={{ bgcolor: '#C6A75E', color: '#1F2A44', fontWeight: 800 }} src={athlete.photoUrl || undefined}>
                    {athlete.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      {athlete.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'var(--sf-copy)' }}>
                      {athlete.position || 'Athlete'} • {athlete.district}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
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

                <Stack direction="row" justifyContent="space-between">
                  <Button
                    size="small"
                    color="error"
                    startIcon={<BookmarkRemoveIcon />}
                    onClick={() => toggleShortlist(athlete.id)}
                  >
                    Remove
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    color="secondary"
                    endIcon={<ArrowForwardIcon />}
                    component={RouterLink}
                    to={`/athlete/${athlete.id}`}
                    sx={{ borderRadius: 999, fontWeight: 700 }}
                  >
                    Open
                  </Button>
                </Stack>
              </SpotlightCard>
            ))}
          </Box>
        )}

        <Divider sx={{ borderColor: 'rgba(198,167,94,0.2)', mb: 4 }} />

        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
          <SendIcon sx={{ color: 'var(--sf-accent)' }} />
          <Typography variant="h5">
            Sent Trial Invitations ({trialInvites.length})
          </Typography>
        </Stack>

        {trialInvites.length === 0 ? (
          <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
            No trial invitations sent yet. Open any athlete's profile to send an invite.
          </Typography>
        ) : (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 3,
            }}
          >
            {trialInvites.map((inv) => (
              <SpotlightCard dark key={inv.id}>
                <Typography variant="h6" color="var(--sf-accent)" gutterBottom>
                  {inv.athleteName} ({inv.sport})
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--sf-copy)' }}>
                  Academy: <strong>{inv.academy}</strong> • Date: <strong>{inv.trialDate}</strong>
                </Typography>
                {inv.venue && (
                  <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mt: 0.5 }}>
                    Venue: {inv.venue}
                  </Typography>
                )}
                {inv.message && (
                  <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mt: 1.5 }}>
                    “{inv.message}”
                  </Typography>
                )}
              </SpotlightCard>
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}