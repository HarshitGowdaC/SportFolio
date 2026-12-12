import { useState, useRef } from 'react';
import {
  Container,
  Typography,
  Box,
  Avatar,
  Chip,
  LinearProgress,
  Button,
  TextField,
  MenuItem,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Divider,
  IconButton,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VideocamIcon from '@mui/icons-material/Videocam';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AddIcon from '@mui/icons-material/Add';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { Link as RouterLink } from 'react-router-dom';
import { useAppContext } from '../context/useAppContext';
import { STATES, STATES_AND_DISTRICTS } from '../data/sportCatalog';
import SpotlightCard from '../components/SpotlightCard';

const VIDEO_TYPES = ['Practice Clip', 'Match Highlights', 'Competition Footage'];
const ACHIEVEMENT_LEVELS = ['Local', 'District', 'Zonal', 'State', 'National'];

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
  '& .MuiSelect-icon': { color: 'var(--sf-accent)' },
};

export default function DashboardPage() {
  const {
    athletes,
    currentUser,
    updatePlayerProfile,
    addSkillVideo,
    addAchievement,
  } = useAppContext();

  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const athlete =
    currentUser?.role === 'athlete'
      ? athletes.find((a) => a.id === currentUser.athleteId)
      : null;

  const [editOpen, setEditOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [achOpen, setAchOpen] = useState(false);

  const [editForm, setEditForm] = useState({
    bio: '',
    position: '',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    village: '',
    phone: '',
    consentForContact: true,
  });

  const [videoForm, setVideoForm] = useState({
    title: '',
    type: 'Match Highlights',
    url: '',
    fileName: '',
    isLocalFile: false,
  });

  const [achForm, setAchForm] = useState({
    title: '',
    year: '2026',
    level: 'District',
  });

  if (!currentUser || !athlete) {
    return (
      <Box sx={{ position: 'relative', minHeight: '85vh', display: 'flex', alignItems: 'center', color: 'var(--sf-ink)' }}>
        <Container maxWidth="sm">
          <SpotlightCard dark sx={{ textAlign: 'center', py: 5 }}>
            <LockOutlinedIcon sx={{ fontSize: 42, color: 'var(--sf-accent)', mb: 2 }} />
            <Typography variant="h4" gutterBottom>
              {currentUser?.role === 'scout'
                ? 'Scout Account Active'
                : 'Sign In to Access Your Dashboard'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mb: 3.5 }}>
              {currentUser?.role === 'scout'
                ? 'You are signed in as a Scout. Visit Discover Talent to browse athletes, or sign in with an athlete account.'
                : 'Sign in with your athlete account (or create one) to manage your videos, achievements, and profile.'}
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button component={RouterLink} to="/register" variant="contained" color="secondary">
                Sign In / Register
              </Button>
              {currentUser?.role === 'scout' && (
                <Button component={RouterLink} to="/discover" variant="outlined" color="secondary">
                  Discover Talent
                </Button>
              )}
            </Stack>
          </SpotlightCard>
        </Container>
      </Box>
    );
  }

  const checks = [
    Boolean(athlete.name),
    Boolean(athlete.sport && athlete.position),
    Boolean(athlete.bio && athlete.bio.trim().length > 10),
    Boolean(athlete.phone),
    athlete.videos.length > 0,
    athlete.achievements.length > 0,
  ];
  const completeness = Math.round(
    (checks.filter(Boolean).length / checks.length) * 100
  );

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      updatePlayerProfile(athlete.id, { photoUrl: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleVideoFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setVideoForm((prev) => ({
      ...prev,
      title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
      url: objectUrl,
      fileName: file.name,
      isLocalFile: true,
    }));
  };

  const handleOpenEdit = () => {
    setEditForm({
      bio: athlete.bio || '',
      position: athlete.position || '',
      state: athlete.state || 'Karnataka',
      district: athlete.district || 'Bengaluru Urban',
      village: athlete.village || '',
      phone: athlete.phone || '',
      consentForContact: athlete.consentForContact,
    });
    setEditOpen(true);
  };

  const handleEditStateChange = (newState) => {
    const districts = STATES_AND_DISTRICTS[newState] || [];
    setEditForm((prev) => ({ ...prev, state: newState, district: districts[0] || '' }));
  };

  const handleSaveEdit = () => {
    updatePlayerProfile(athlete.id, editForm);
    setEditOpen(false);
  };

  const handleAddVideo = (e) => {
    e.preventDefault();
    if (!videoForm.title.trim() || !videoForm.url.trim()) return;
    addSkillVideo(athlete.id, videoForm);
    setVideoForm({ title: '', type: 'Match Highlights', url: '', fileName: '', isLocalFile: false });
    setVideoOpen(false);
  };

  const handleAddAchievement = (e) => {
    e.preventDefault();
    if (!achForm.title.trim()) return;
    addAchievement(athlete.id, achForm);
    setAchForm({ title: '', year: '2026', level: 'District' });
    setAchOpen(false);
  };

  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', color: 'var(--sf-ink)', py: 5 }}>
      <Container maxWidth="lg">
        {/* Profile Header Card */}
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
              {/* Avatar with Photo Upload */}
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  src={athlete.photoUrl || undefined}
                  sx={{
                    width: 86,
                    height: 86,
                    bgcolor: '#C6A75E',
                    color: '#1F2A44',
                    fontSize: '2rem',
                    fontWeight: 800,
                    border: '2px solid rgba(198,167,94,0.6)',
                  }}
                >
                  {athlete.name.charAt(0).toUpperCase()}
                </Avatar>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handlePhotoUpload}
                />
                <IconButton
                  size="small"
                  onClick={() => photoInputRef.current?.click()}
                  aria-label="upload profile photo"
                  sx={{
                    position: 'absolute',
                    bottom: -2,
                    right: -2,
                    bgcolor: '#1F2A44',
                    color: '#DEC68B',
                    border: '1px solid #C6A75E',
                    '&:hover': { bgcolor: '#131A2B' },
                  }}
                >
                  <PhotoCameraIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>

              <Box>
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                  <Typography variant="h4" fontWeight={700}>
                    {athlete.name}
                  </Typography>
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
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 1, color: 'var(--sf-soft-copy)' }}>
                  <LocationOnIcon fontSize="small" sx={{ color: 'var(--sf-accent)' }} />
                  <Typography variant="body2">
                    {athlete.village}, {athlete.district}
                    {athlete.state ? `, ${athlete.state}` : ''}
                  </Typography>
                  {athlete.consentForContact && (
                    <Chip
                      icon={<CheckCircleIcon sx={{ color: 'var(--sf-accent) !important' }} />}
                      label="Open to Trial Invites"
                      size="small"
                      sx={{
                        ml: 1,
                        bgcolor: 'rgba(198, 167, 94, 0.16)',
                        color: 'var(--sf-copy)',
                        border: '1px solid rgba(198, 167, 94, 0.45)',
                      }}
                    />
                  )}
                </Stack>
              </Box>
            </Stack>

            <Button
              variant="contained"
              color="secondary"
              startIcon={<EditIcon />}
              onClick={handleOpenEdit}
              sx={{ borderRadius: 999, fontWeight: 700 }}
            >
              Edit Profile
            </Button>
          </Box>

          {/* Profile Completeness */}
          <Box sx={{ mt: 3.5, pt: 2.5, borderTop: '1px solid rgba(198, 167, 94, 0.18)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" fontWeight={600} color="var(--sf-copy)">
                Profile Completeness
              </Typography>
              <Typography variant="body2" fontWeight={700} color="var(--sf-accent)">
                {completeness}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={completeness}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: 'rgb(var(--sf-wash-rgb) / 0.12)',
                '& .MuiLinearProgress-bar': { bgcolor: 'var(--sf-accent)' },
              }}
            />
          </Box>
        </SpotlightCard>

        {/* Two-Column Content */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.35fr 1fr' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          {/* Left: Bio & Skill Videos */}
          <Stack spacing={3}>
            <SpotlightCard dark>
              <Typography variant="h6" color="var(--sf-accent)" gutterBottom>
                About Athlete
              </Typography>
              <Typography variant="body1" sx={{ color: 'var(--sf-soft-copy)', lineHeight: 1.7 }}>
                {athlete.bio || 'No bio added yet. Click "Edit Profile" to share your sporting background.'}
              </Typography>
            </SpotlightCard>

            <SpotlightCard dark>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  flexWrap: 'wrap',
                  width: '100%',
                  mb: 2.5,
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <VideocamIcon sx={{ color: 'var(--sf-accent)' }} />
                  <Typography variant="h6">
                    Skill Videos ({athlete.videos.length})
                  </Typography>
                </Stack>
                <Button
                  variant="outlined"
                  color="secondary"
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={() => setVideoOpen(true)}
                  sx={{ borderRadius: 999, flexShrink: 0 }}
                >
                  Add Video
                </Button>
              </Box>

              {athlete.videos.length === 0 ? (
                <Box sx={{ p: 3, textAlign: 'center', bgcolor: 'rgb(var(--sf-wash-rgb) / 0.03)', borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
                    No skill videos yet. Upload an MP4 clip or paste a link so scouts can evaluate your game.
                  </Typography>
                </Box>
              ) : (
                <Stack spacing={2}>
                  {athlete.videos.map((vid) => {
                    const isVideoFile =
                      vid.isLocalFile ||
                      vid.url.startsWith('blob:') ||
                      /\.(mp4|webm|mov)(\?|$)/i.test(vid.url);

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
                            sx={{ width: '100%', maxHeight: 260, borderRadius: 2, bgcolor: '#000' }}
                          />
                        ) : (
                          <Button
                            href={vid.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            color="secondary"
                          >
                            Watch Video ↗
                          </Button>
                        )}
                      </Box>
                    );
                  })}
                </Stack>
              )}
            </SpotlightCard>
          </Stack>

          {/* Right: Achievements */}
          <SpotlightCard dark>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2,
                flexWrap: 'wrap',
                width: '100%',
                mb: 2.5,
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <EmojiEventsIcon sx={{ color: 'var(--sf-accent)' }} />
                <Typography variant="h6">
                  Achievements ({athlete.achievements.length})
                </Typography>
              </Stack>
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => setAchOpen(true)}
                sx={{ borderRadius: 999, flexShrink: 0 }}
              >
                Add Record
              </Button>
            </Box>

            {athlete.achievements.length === 0 ? (
              <Box sx={{ p: 3, textAlign: 'center', bgcolor: 'rgb(var(--sf-wash-rgb) / 0.03)', borderRadius: 2 }}>
                <Typography variant="body2" sx={{ color: 'var(--sf-muted)' }}>
                  Add tournament medals, certificates, or personal bests.
                </Typography>
              </Box>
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

            <Divider sx={{ my: 3, borderColor: 'rgba(198,167,94,0.18)' }} />
            <Typography variant="caption" sx={{ color: 'var(--sf-muted)' }} display="block">
              Contact: <strong>{athlete.phone}</strong>
            </Typography>
          </SpotlightCard>
        </Box>
      </Container>

      {/* Edit Profile Dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth maxWidth="sm" PaperProps={{ sx: dialogPaperSx }}>
        <DialogTitle>Edit Athlete Profile</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Playing Position / Event"
              value={editForm.position}
              onChange={(e) => setEditForm({ ...editForm, position: e.target.value })}
              sx={fieldSx}
            />
            <TextField
              select
              fullWidth
              label="State"
              value={editForm.state}
              onChange={(e) => handleEditStateChange(e.target.value)}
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
              value={editForm.district}
              onChange={(e) => setEditForm({ ...editForm, district: e.target.value })}
              sx={fieldSx}
            >
              {(STATES_AND_DISTRICTS[editForm.state] || []).map((d) => (
                <MenuItem key={d} value={d}>
                  {d}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              fullWidth
              label="City / Town / Area"
              value={editForm.village}
              onChange={(e) => setEditForm({ ...editForm, village: e.target.value })}
              sx={fieldSx}
            />
            <TextField
              fullWidth
              label="Phone / WhatsApp"
              value={editForm.phone}
              onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              sx={fieldSx}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Sporting Bio"
              value={editForm.bio}
              onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              sx={fieldSx}
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={editForm.consentForContact}
                  onChange={(e) =>
                    setEditForm({ ...editForm, consentForContact: e.target.checked })
                  }
                  sx={{ color: 'var(--sf-accent)', '&.Mui-checked': { color: 'var(--sf-accent)' } }}
                />
              }
              label="Allow coaches & scouts to contact me for trials"
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditOpen(false)} sx={{ color: 'var(--sf-copy)' }}>
            Cancel
          </Button>
          <Button variant="contained" color="secondary" onClick={handleSaveEdit}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Video Dialog (MP4 File Upload OR URL) */}
      <Dialog open={videoOpen} onClose={() => setVideoOpen(false)} fullWidth maxWidth="sm" PaperProps={{ sx: dialogPaperSx }}>
        <Box component="form" onSubmit={handleAddVideo}>
          <DialogTitle>Add Skill Video</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                required
                label="Video Title"
                value={videoForm.title}
                onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })}
                sx={fieldSx}
              />
              <TextField
                select
                fullWidth
                label="Clip Type"
                value={videoForm.type}
                onChange={(e) => setVideoForm({ ...videoForm, type: e.target.value })}
                sx={fieldSx}
              >
                {VIDEO_TYPES.map((t) => (
                  <MenuItem key={t} value={t}>
                    {t}
                  </MenuItem>
                ))}
              </TextField>

              <Box>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/mp4,video/*"
                  hidden
                  onChange={handleVideoFileSelect}
                />
                <Button
                  fullWidth
                  variant="outlined"
                  color="secondary"
                  startIcon={<UploadFileIcon />}
                  onClick={() => videoInputRef.current?.click()}
                  sx={{ py: 1.4, borderStyle: 'dashed' }}
                >
                  {videoForm.fileName ? `Selected: ${videoForm.fileName}` : 'Upload MP4 / Video File'}
                </Button>
              </Box>

              <Divider sx={{ borderColor: 'rgba(198,167,94,0.18)', color: 'var(--sf-muted)', fontSize: '0.75rem' }}>
                OR PASTE VIDEO LINK
              </Divider>

              <TextField
                fullWidth
                label="Video URL (YouTube / Drive / MP4)"
                placeholder="https://youtube.com/..."
                value={videoForm.isLocalFile ? '' : videoForm.url}
                onChange={(e) =>
                  setVideoForm({
                    ...videoForm,
                    url: e.target.value,
                    fileName: '',
                    isLocalFile: false,
                  })
                }
                sx={fieldSx}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setVideoOpen(false)} sx={{ color: 'var(--sf-copy)' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="secondary" disabled={!videoForm.url.trim()}>
              Add Video
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

      {/* Add Achievement Dialog */}
      <Dialog open={achOpen} onClose={() => setAchOpen(false)} fullWidth maxWidth="sm" PaperProps={{ sx: dialogPaperSx }}>
        <Box component="form" onSubmit={handleAddAchievement}>
          <DialogTitle>Add Achievement</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              <TextField
                fullWidth
                required
                label="Achievement / Medal / Personal Best"
                value={achForm.title}
                onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
                sx={fieldSx}
              />
              <TextField
                select
                fullWidth
                label="Competition Level"
                value={achForm.level}
                onChange={(e) => setAchForm({ ...achForm, level: e.target.value })}
                sx={fieldSx}
              >
                {ACHIEVEMENT_LEVELS.map((lvl) => (
                  <MenuItem key={lvl} value={lvl}>
                    {lvl}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                label="Year"
                value={achForm.year}
                onChange={(e) => setAchForm({ ...achForm, year: e.target.value })}
                sx={fieldSx}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setAchOpen(false)} sx={{ color: 'var(--sf-copy)' }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="secondary">
              Add Achievement
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
