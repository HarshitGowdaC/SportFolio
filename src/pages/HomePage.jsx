import { useEffect, useRef, useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
  Avatar,
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SouthIcon from '@mui/icons-material/South';
import VideocamIcon from '@mui/icons-material/Videocam';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Link as RouterLink } from 'react-router-dom';
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useInView,
  animate,
} from 'framer-motion';
import Interactive3DBackground from '../components/Interactive3DBackground';
import SpotlightCard from '../components/SpotlightCard';
import { useAppContext } from '../context/AppContext';

/* 1. Magnetic Button Wrapper */
function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY, display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}

/* 2. Animated Number Counter */
function AnimatedCounter({ value, suffix = '+' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* 3. Custom Spring Cursor Aura (Desktop) */
function CursorAura() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const auraX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const auraY = useSpring(cursorY, { stiffness: 120, damping: 24 });
  const dotX = useSpring(cursorX, { stiffness: 550, damping: 32 });
  const dotY = useSpring(cursorY, { stiffness: 550, damping: 32 });

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  return (
    <Box sx={{ display: { xs: 'none', md: 'block' }, pointerEvents: 'none' }}>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
          width: 44,
          height: 44,
          borderRadius: '50%',
          border: '1px solid rgba(198, 167, 94, 0.55)',
          backgroundColor: 'rgba(198, 167, 94, 0.05)',
          zIndex: 1500,
        }}
      />
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#C6A75E',
          zIndex: 1501,
        }}
      />
    </Box>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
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

const marqueeSports = [
  'ATHLETICS',
  'KABADDI',
  'FOOTBALL',
  'CRICKET',
  'KHO-KHO',
  'BADMINTON',
  'VOLLEYBALL',
  'SWIMMING',
  'WRESTLING',
  'HOCKEY',
];

export default function HomePage() {
  const { athletes } = useAppContext();
  const totalDisplayed = 100 + Math.max(0, athletes.length - 4);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const cardParallax = useTransform(scrollYProgress, [0.3, 0.7], [30, -30]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box sx={{ position: 'relative', color: '#FFFFFF' }}>
      <CursorAura />
      <Interactive3DBackground />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'linear-gradient(90deg, #C6A75E, #E8DCC8)',
          zIndex: 1400,
        }}
      />

      <Box sx={{ position: 'relative', zIndex: 2 }}>
        {/* CHAPTER 01: HERO */}
        <Box
          id="ch-1"
          sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', pt: 12, pb: 6 }}
        >
          <Container maxWidth="lg">
            {/* Minimal Live Eyebrow */}
            <motion.div initial="hidden" animate="visible" custom={0.05} variants={reveal}>
              <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 3 }}>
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
                  sx={{
                    color: '#E8DCC8',
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    fontSize: '0.72rem',
                  }}
                >
                  SPORTFOLIO — ATHLETE DISCOVERY
                </Typography>
              </Stack>
            </motion.div>

            {/* Punchy Editorial Headline with Italic Serif Contrast */}
            <Typography variant="h1" sx={{ maxWidth: 760, mb: 2.5 }}>
              <Box component="span" sx={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  Raw Talent.
                </motion.span>
              </Box>
              <Box component="span" sx={{ display: 'block', overflow: 'hidden' }}>
                <motion.span
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'inline-block' }}
                >
                  Scouted{' '}
                  <Box component="span" sx={serifAccentSx}>
                    Everywhere.
                  </Box>
                </motion.span>
              </Box>
            </Typography>

            <motion.div initial="hidden" animate="visible" custom={0.35} variants={reveal}>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.12rem' },
                  color: 'rgba(232, 220, 200, 0.82)',
                  maxWidth: 480,
                  mb: 5,
                  lineHeight: 1.65,
                }}
              >
                One verified portfolio for your game film, stats, and medals—built for coaches and academies.
              </Typography>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={0.45} variants={reveal}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="flex-start">
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    size="large"
                    color="secondary"
                    startIcon={<PersonAddIcon />}
                    sx={{ py: 1.5, px: 3.5, fontWeight: 700 }}
                  >
                    Register as Athlete
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to="/discover"
                    variant="outlined"
                    size="large"
                    startIcon={<SearchIcon />}
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      py: 1.5,
                      px: 3.5,
                      color: '#E8DCC8',
                      borderColor: 'rgba(198, 167, 94, 0.55)',
                      backdropFilter: 'blur(8px)',
                      '&:hover': {
                        borderColor: '#FFFFFF',
                        bgcolor: 'rgba(198, 167, 94, 0.16)',
                      },
                    }}
                  >
                    Discover Talent
                  </Button>
                </Magnetic>
              </Stack>
            </motion.div>

            <motion.div initial="hidden" animate="visible" custom={0.6} variants={reveal}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                onClick={() => scrollTo('ch-2')}
                sx={{ mt: 8, cursor: 'pointer', color: '#C6A75E', width: 'fit-content' }}
              >
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ display: 'flex' }}
                >
                  <SouthIcon fontSize="small" />
                </motion.div>
                <Typography variant="caption" sx={{ letterSpacing: '0.16em', fontWeight: 700 }}>
                  SCROLL TO EXPLORE
                </Typography>
              </Stack>
            </motion.div>
          </Container>
        </Box>

        {/* GLASS MARQUEE STRIP */}
        <Box
          sx={{
            bgcolor: 'rgba(19, 26, 43, 0.55)',
            backdropFilter: 'blur(10px)',
            py: 2,
            overflow: 'hidden',
            borderTop: '1px solid rgba(198, 167, 94, 0.2)',
            borderBottom: '1px solid rgba(198, 167, 94, 0.2)',
          }}
        >
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'flex', width: 'max-content', gap: '48px' }}
          >
            {[...marqueeSports, ...marqueeSports].map((sport, i) => (
              <Stack key={i} direction="row" spacing={6} alignItems="center">
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    color: i % 2 === 0 ? '#E8DCC8' : '#C6A75E',
                  }}
                >
                  {sport}
                </Typography>
                <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: '#C6A75E' }} />
              </Stack>
            ))}
          </motion.div>
        </Box>

        {/* CHAPTER 02: THE PROBLEM */}
        <Box
          id="ch-2"
          sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', py: 10 }}
        >
          <Container maxWidth="lg">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={reveal}
            >
              <SpotlightCard dark sx={{ p: { xs: 4, md: 6 } }}>
                <Typography
                  variant="overline"
                  sx={{ color: '#C6A75E', fontWeight: 700, letterSpacing: '0.14em' }}
                >
                  02 — THE VISIBILITY GAP
                </Typography>
                <Typography variant="h2" sx={{ mt: 1.5, mb: 2.5, maxWidth: 680 }}>
                  Great players shouldn't stay{' '}
                  <Box component="span" sx={serifAccentSx}>
                    invisible.
                  </Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.08rem' },
                    color: 'rgba(232, 220, 200, 0.82)',
                    maxWidth: 660,
                    lineHeight: 1.75,
                  }}
                >
                  No more scattered reels or costly trial travel. Put your game film,
                  playing position, and verified medals in one place where academies
                  actually look.
                </Typography>
              </SpotlightCard>
            </motion.div>
          </Container>
        </Box>

        {/* CHAPTER 03: ATHLETE PORTFOLIO (WITH SCROLL PARALLAX) */}
        <Box
          id="ch-3"
          sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', py: 10 }}
        >
          <Container maxWidth="lg">
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                gap: 6,
                alignItems: 'center',
              }}
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={reveal}
              >
                <Typography
                  variant="overline"
                  sx={{ color: '#C6A75E', fontWeight: 700, letterSpacing: '0.14em' }}
                >
                  03 — ATHLETIC RESUME
                </Typography>
                <Typography variant="h2" sx={{ mt: 1.5, mb: 2.5 }}>
                  Game film. Medals.{' '}
                  <Box component="span" sx={serifAccentSx}>
                    Verified.
                  </Box>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'rgba(232, 220, 200, 0.8)', mb: 4, lineHeight: 1.75 }}
                >
                  Build a structured sports profile in minutes—track completeness,
                  upload practice clips, and log tournament records.
                </Typography>
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to="/discover"
                    variant="outlined"
                    color="secondary"
                    endIcon={<ArrowForwardIcon />}
                  >
                    Discover Professional Profiles
                  </Button>
                </Magnetic>
              </motion.div>

              <motion.div
                style={{ y: cardParallax }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={0.15}
                variants={reveal}
              >
                <SpotlightCard dark>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
                    <Avatar sx={{ width: 58, height: 58, bgcolor: '#C6A75E', color: '#1F2A44', fontWeight: 800 }}>
                      K
                    </Avatar>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography variant="h5" fontWeight={700}>
                          Kiran Gowda
                        </Typography>
                        <VerifiedIcon sx={{ color: '#C6A75E', fontSize: 20 }} />
                      </Stack>
                      <Typography variant="body2" sx={{ color: '#E8DCC8' }}>
                        Kabaddi • Raider • Under-19
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
                    <Chip
                      icon={<VideocamIcon sx={{ color: '#C6A75E !important' }} />}
                      label="Match Highlights"
                      sx={{ bgcolor: 'rgba(232,220,200,0.1)', color: '#E8DCC8' }}
                    />
                    <Chip
                      icon={<EmojiEventsIcon sx={{ color: '#C6A75E !important' }} />}
                      label="District Gold 2025"
                      sx={{ bgcolor: 'rgba(198,167,94,0.2)', color: '#C6A75E' }}
                    />
                  </Stack>

                  <Typography variant="body2" sx={{ color: 'rgba(232,220,200,0.78)', lineHeight: 1.7 }}>
                    “State-level raider with 3 years of inter-taluk tournament
                    experience—open to academy trials.”
                  </Typography>
                </SpotlightCard>
              </motion.div>
            </Box>
          </Container>
        </Box>

        {/* CHAPTER 04: SCOUTING & IMPACT */}
        <Box
          id="ch-4"
          sx={{ minHeight: '85vh', display: 'flex', alignItems: 'center', py: 10 }}
        >
          <Container maxWidth="lg">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={reveal}
            >
              <Typography
                variant="overline"
                sx={{ color: '#C6A75E', fontWeight: 700, letterSpacing: '0.14em' }}
              >
                04 — DIRECT SCOUT DISCOVERY
              </Typography>
              <Typography variant="h2" sx={{ mt: 1.5, mb: 5, maxWidth: 640 }}>
                Scout smarter. Filter in{' '}
                <Box component="span" sx={serifAccentSx}>
                  seconds.
                </Box>
              </Typography>
            </motion.div>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                gap: 3,
              }}
            >
              {[
                {
                  val: <AnimatedCounter value={totalDisplayed} suffix="+" />,
                  label: 'Registered Athletes',
                  sub: 'Growing verified talent pool',
                },
                {
                  val: 'All Sports',
                  label: 'Every Discipline',
                  sub: 'Preset & custom sport support',
                },
                {
                  val: '100% Free',
                  label: 'Consent-First',
                  sub: 'Zero-cost athlete access & privacy',
                },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  custom={idx * 0.12}
                  variants={reveal}
                  style={{ height: '100%' }}
                >
                  <SpotlightCard dark>
                    <Typography variant="h3" sx={{ color: '#C6A75E', mb: 1, fontVariantNumeric: 'tabular-nums' }}>
                      {stat.val}
                    </Typography>
                    <Typography variant="h6" sx={{ mb: 0.5 }}>
                      {stat.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(232,220,200,0.72)' }}>
                      {stat.sub}
                    </Typography>
                  </SpotlightCard>
                </motion.div>
              ))}
            </Box>
          </Container>
        </Box>

        {/* CHAPTER 05: FINAL CTA */}
        <Box
          id="ch-5"
          sx={{ minHeight: '70vh', display: 'flex', alignItems: 'center', py: 10 }}
        >
          <Container maxWidth="md" sx={{ textAlign: 'center' }}>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={reveal}
            >
              <Typography
                variant="overline"
                sx={{ color: '#C6A75E', fontWeight: 700, letterSpacing: '0.14em' }}
              >
                05 — GET DISCOVERED
              </Typography>
              <Typography variant="h2" sx={{ mt: 1.5, mb: 2.5 }}>
                Your game deserves a{' '}
                <Box component="span" sx={serifAccentSx}>
                  stage.
                </Box>
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  color: 'rgba(232, 220, 200, 0.8)',
                  maxWidth: 480,
                  mx: 'auto',
                  mb: 5,
                }}
              >
                Create your athlete profile in minutes or step into the scout directory.
              </Typography>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}
              >
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="secondary"
                    size="large"
                    sx={{ py: 1.5, px: 4, fontWeight: 700 }}
                  >
                    Create Athlete Profile
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    component={RouterLink}
                    to="/discover"
                    variant="outlined"
                    size="large"
                    sx={{
                      py: 1.5,
                      px: 4,
                      color: '#E8DCC8',
                      borderColor: 'rgba(198, 167, 94, 0.6)',
                    }}
                  >
                    Open Scout Directory
                  </Button>
                </Magnetic>
              </Stack>
            </motion.div>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}