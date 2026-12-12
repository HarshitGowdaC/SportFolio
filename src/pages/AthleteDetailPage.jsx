import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Avatar,
  Chip,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import SendIcon from '@mui/icons-material/Send';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import VideocamIcon from '@mui/icons-material/Videocam';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { useAppContext } from '../context/useAppContext';
import SpotlightCard from '../components/SpotlightCard';

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  if (url.includes('youtube.com/embed/')) return url;
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

const dialogPaperSx = {
  bgcolor: 'var(--sf-paper)',
  color: 'var(--sf-ink)',
  border: '1px solid rgba(198, 167, 94, 0.3)',
};

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    color: 'var(--sf-ink)',
    bgcolor: 'rgb(var(--sf-wash-rgb) / 0.04)',
    borderRadius: 2,
    '& fieldset': { borderColor: 'rgba(198, 167, 94, 0.25)' },
    '&:hover fieldset': { borderColor: 'rgba(198, 167, 94, 0.55)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--sf-accent)' },
  },
  '& .MuiInputLabel-root': { color: 'var(--sf-muted)' },
  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--sf-accent)' },
};

export default function AthleteDetailPage() {
  const { id } = useParams();
  const { athletes, shortlist, toggleShortlist, sendTrialInvite, currentUser } =
    useAppContext();

  const athlete = athletes.find((a) => a.id === id);
  const isShortlisted = shortlist.includes(id);

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteSent, setInviteSent] = useState(false);
  const [inviteForm, setInviteForm] = useState({
    academy: currentUser?.academy || '',
    trialDate: '',
    venue: '',
    message: '',
  });

  if (!athlete) {
    return (
      <Box sx={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', color: 'var(--sf-ink)' }}>
        <Container maxWidth="sm">
          <SpotlightCard dark sx={{ textAlign: 'center', py: 5 }}>
            <Typography variant="h5" gutterBottom>
              Athlete profile not found.
            </Typography>
            <Button component={RouterLink} to="/discover" variant="contained" color="secondary" sx={{ mt: 2 }}>
              Back to Discover
            </Button>
          </SpotlightCard>
        </Container>
      </Box>
    );
  }

  const handleSendInvite = (e) => {
    e.preventDefault();
    if (!inviteForm.academy.trim() || !inviteForm.trialDate) return;

    sendTrialInvite({
      athleteId: athlete.id,
      athleteName: athlete.name,
      sport: athlete.sport,
      ...inviteForm,
    });
    setInviteOpen(false);
    setInviteSent(true);
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', color: 'var(--sf-ink)', py: 5 }}>
      <Container maxWidth="lg">
        <Button
          component={RouterLink}
          to="/discover"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2.5, color: 'var(--sf-copy)' }}
        >
          Back to Discover
        </Button>

        {inviteSent && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setInviteSent(false)}>
            Trial invitation sent to <strong>{athlete.name}</strong>! Track it anytime on the Shortlist page.
          </Alert>
        )}

        {/* Header Card */}
        <SpotlightCard dark sx={{ mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 3,
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
            }}
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ xs: 'flex-start', sm: 'center' }}>
              <Avatar
                src={athlete.photoUrl || undefined}
                sx={{
                  width: 82,
                  height: 82,
                  bgcolor: '#C6A75E',
                  color: '#1F2A44',
                  fontSize: '2rem',
                  fontWeight: 800,
                }}
              >
                {athlete.name.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Typography variant="h4" fontWeight={700}>
                    {athlete.name}
                  </Typography>
                  <VerifiedIcon sx={{ color: 'var(--sf-accent)', fontSize: 22 }} />
                  <Chip
                    label={athlete.sport}
                    size="small"
                    sx={{ bgcolor: '#C6A75E', color: '#1F2A44', fontWeight: 700 }}
                  />
                  <Chip
                    label={athlete.ageGroup}
                    size="small"
                    sx={{ bgcolor: 'rgb(var(--sf-copy-rgb) / 0.14)', color: 'var(--sf-copy)' }}
                  />
                </Stack>
                <Typography variant="body1" sx={{ color: 'var(--sf-copy)', mt: 0.5 }}>
                  {athlete.position || 'Athlete'} • Age {athlete.age}
                </Typography>
                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1, color: 'var(--sf-soft-copy)' }}>
                  <LocationOnIcon fontSize="small" sx={{ color: 'var(--sf-accent)' }} />
                  <Typography variant="body2">
                    {athlete.village}, {athlete.district}
                    {athlete.state ? `, ${athlete.state}` : ''}
                  </Typography>
                </Stack>
              </Box>
            </Stack>

            <Stack direction={{ xs: 'row', md: 'column' }} spacing={1.5}>
              <Button
                variant={isShortlisted ? 'contained' : 'outlined'}
                color="secondary"
                startIcon={isShortlisted ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                onClick={() => toggleShortlist(athlete.id)}
                sx={{ borderRadius: 999 }}
              >
                {isShortlisted ? 'Shortlisted' : 'Shortlist Athlete'}
              </Button>

              <Button
                variant="contained"
                color="secondary"
                startIcon={<SendIcon />}
                disabled={!athlete.consentForContact}
                onClick={() => setInviteOpen(true)}
                sx={{ borderRadius: 999, fontWeight: 700 }}
              >
                {athlete.consentForContact ? 'Send Trial Invite' : 'Contact Restricted'}
              </Button>
            </Stack>
          </Box>
        </SpotlightCard>

        {/* Two-Column Details */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.35fr 1fr' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          <Stack spacing={3}>
            <SpotlightCard dark>
              <Typography variant="h6" color="var(--sf-accent)" gutterBottom>
                Athletic Bio
              </Typography>
              <Typography variant="body1" sx={{ color: 'var(--sf-soft-copy)', lineHeight: 1.7 }}>
                {athlete.bio || 'No bio provided.'}
              </Typography>
            </SpotlightCard>

            <SpotlightCard dark>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
                <VideocamIcon sx={{ color: 'var(--sf-accent)' }} />
                <Typography variant="h6">
                  Skill Videos ({athlete.videos.length})
                </Typography>
              </Stack>

              {athlete.videos.length === 0 ? (
                <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
                  No skill videos uploaded yet.
                </Typography>
              ) : (
                <Stack spacing={2.5}>
                  {athlete.videos.map((vid) => {
                    const isVideoFile =
                      vid.isLocalFile ||
                      vid.url.startsWith('blob:') ||
                      /\.(mp4|webm|mov)(\?|$)/i.test(vid.url);
                    const embedUrl = isVideoFile ? null : getYouTubeEmbedUrl(vid.url);

                    return (
                      <Box
                        key={vid.id}
                        sx={{
                          p: 2,
                          borderRadius: 2.5,
                          bgcolor: 'rgb(var(--sf-wash-rgb) / 0.04)',
                          border: '1px solid rgba(198,167,94,0.18)',
                        }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.5 }}>
                          <Typography variant="subtitle1" fontWeight={700}>
                            {vid.title}
                          </Typography>
                          <Chip
                            label={vid.type}
                            size="small"
                            sx={{ bgcolor: 'rgba(198,167,94,0.18)', color: 'var(--sf-accent)', fontWeight: 600 }}
                          />
                        </Box>

                        {isVideoFile ? (
                          <Box
                            component="video"
                            controls
                            src={vid.url}
                            sx={{ width: '100%', maxHeight: 280, borderRadius: 2, bgcolor: '#000' }}
                          />
                        ) : embedUrl ? (
                          <Box
                            component="iframe"
                            src={embedUrl}
                            title={vid.title}
                            allowFullScreen
                            sx={{ width: '100%', height: 250, border: 0, borderRadius: 2 }}
                          />
                        ) : (
                          <Button
                            href={vid.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="outlined"
                            color="secondary"
                            size="small"
                          >
                            Open Video Link ↗
                          </Button>
                        )}
                      </Box>
                    );
                  })}
                </Stack>
              )}
            </SpotlightCard>
          </Stack>

          <Stack spacing={3}>
            <SpotlightCard dark>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2.5 }}>
                <EmojiEventsIcon sx={{ color: 'var(--sf-accent)' }} />
                <Typography variant="h6">
                  Achievements ({athlete.achievements.length})
                </Typography>
              </Stack>

              {athlete.achievements.length === 0 ? (
                <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
                  No achievements recorded yet.
                </Typography>
              ) : (
                <Stack spacing={2}>
                  {athlete.achievements.map((ach) => (
                    <Box
                      key={ach.id}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: 'rgb(var(--sf-wash-rgb) / 0.04)',
                        borderLeft: '3px solid #C6A75E',
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={700}>
                        {ach.title}
                      </Typography>
                      {(ach.level || ach.year) && (
                        <Typography variant="caption" sx={{ color: 'var(--sf-muted)' }}>
                          {[ach.level && `${ach.level} Level`, ach.year].filter(Boolean).join(' • ')}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              )}
            </SpotlightCard>

            <SpotlightCard dark>
              <Typography variant="subtitle1" fontWeight={700} color="var(--sf-accent)" gutterBottom>
                Contact & Consent
              </Typography>
              {athlete.consentForContact ? (
                <Typography variant="body2" sx={{ color: 'var(--sf-soft-copy)' }}>
                  This athlete has consented to trial invitations. Phone:{' '}
                  <strong>{athlete.phone}</strong>
                </Typography>
              ) : (
                <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
                  Direct contact details are hidden per athlete privacy preference.
                </Typography>
              )}
            </SpotlightCard>
          </Stack>
        </Box>
      </Container>

      {/* Trial Invitation Modal */}
      <Dialog open={inviteOpen} onClose={() => setInviteOpen(false)} fullWidth maxWidth="sm" PaperProps={{ sx: dialogPaperSx }}>
        <Box component="form" onSubmit={handleSendInvite}>
          <DialogTitle>Send Trial Invitation to {athlete.name}</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                required
                label="Academy / Club / Organisation"
                value={inviteForm.academy}
                onChange={(e) => setInviteForm({ ...inviteForm, academy: e.target.value })}
                sx={fieldSx}
              />
              <TextField
                fullWidth
                required
                type="date"
                label="Trial Date"
                slotProps={{ inputLabel: { shrink: true } }}
                value={inviteForm.trialDate}
                onChange={(e) => setInviteForm({ ...inviteForm, trialDate: e.target.value })}
                sx={{ ...fieldSx, colorScheme: 'dark' }}
              />
              <TextField
                fullWidth
                label="Venue / Location"
                placeholder="e.g., Kanteerava Stadium, Bengaluru"
                value={inviteForm.venue}
                onChange={(e) => setInviteForm({ ...inviteForm, venue: e.target.value })}
                sx={fieldSx}
              />
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Message to Athlete"
                placeholder="Include reporting time, gear needed, or trial details..."
                value={inviteForm.message}
                onChange={(e) => setInviteForm({ ...inviteForm, message: e.target.value })}
                sx={fieldSx}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setInviteOpen(false)} sx={{ color: 'var(--sf-copy)' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="secondary">
              Send Invitation
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
