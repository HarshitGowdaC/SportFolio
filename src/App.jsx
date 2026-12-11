import { useEffect } from 'react';
import { Routes, Route, useLocation, Link as RouterLink } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Box, Typography, Button } from '@mui/material';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import ToastBanner from './components/ToastBanner';
import CursorAura from './components/CursorAura';
import Interactive3DBackground from './components/Interactive3DBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import DiscoverPage from './pages/DiscoverPage';
import AthleteDetailPage from './pages/AthleteDetailPage';
import ShortlistPage from './pages/ShortlistPage';
import FirebaseBackend from './sportfolio-firebase/FirebaseBackend.jsx';
export default function App() {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#070B14',
      }}
    >
      <Preloader />
      <ToastBanner />
      <CursorAura />
      <Interactive3DBackground />

      <Navbar />

      <Box sx={{ position: 'relative', zIndex: 2, flex: 1 }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
          <Route path="/firebase/*" element={<FirebaseBackend />} />
            <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
            <Route path="/discover" element={<PageTransition><DiscoverPage /></PageTransition>} />
            <Route path="/dashboard" element={<PageTransition><DashboardPage /></PageTransition>} />
            <Route path="/shortlist" element={<PageTransition><ShortlistPage /></PageTransition>} />
            <Route path="/register" element={<PageTransition><RegisterPage /></PageTransition>} />
            <Route path="/athlete/:id" element={<PageTransition><AthleteDetailPage /></PageTransition>} />
            <Route
              path="*"
              element={
                <PageTransition>
                  <Box
                    sx={{
                      minHeight: '75vh',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      color: '#FFFFFF',
                      px: 2,
                    }}
                  >
                    <Box>
                      <Typography variant="h1" sx={{ color: '#C6A75E', mb: 1 }}>
                        404
                      </Typography>
                      <Typography variant="h5" sx={{ mb: 3 }}>
                        Page not found
                      </Typography>
                      <Button component={RouterLink} to="/" variant="contained" color="secondary">
                        Back to Home
                      </Button>
                    </Box>
                  </Box>
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </Box>

      <Footer />
    </Box>
  );
}