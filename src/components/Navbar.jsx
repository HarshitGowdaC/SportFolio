import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import InstallMobileIcon from '@mui/icons-material/InstallMobile';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/useAppContext';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Discover', path: '/discover', matchPrefix: '/athlete' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Shortlist', path: '/shortlist' },
];

export default function Navbar({ appearance }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [iosTipOpen, setIosTipOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAppContext();

  const isIos =
    typeof window !== 'undefined' &&
    /iphone|ipad|ipod/i.test(window.navigator.userAgent);
  const isStandalone =
    typeof window !== 'undefined' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const canShowInstall = !isStandalone && (Boolean(installPrompt) || isIos);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
    } else if (isIos) {
      setIosTipOpen(true);
    }
  };

  const handleLogout = () => {
    setMenuAnchor(null);
    logout();
    navigate('/');
  };

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);
  const isHome = location.pathname === '/';
  const isIsland = scrolled || !isHome;

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          pointerEvents: 'none',
          pt: isIsland ? 1.75 : 1,
          px: 2,
          transition: 'padding 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Container
          maxWidth="lg"
          disableGutters={!isIsland}
          sx={{ display: 'flex', justifyContent: 'center' }}
        >
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            style={{
              pointerEvents: 'auto',
              width: '100%',
              maxWidth: isIsland ? 820 : 1200,
              borderRadius: isIsland ? 999 : 0,
              padding: isIsland ? '8px 16px' : '10px 20px',
              backgroundColor: isIsland ? 'rgb(var(--sf-bar-rgb) / 0.80)' : 'transparent',
              backdropFilter: isIsland ? 'blur(22px) saturate(160%)' : 'none',
              WebkitBackdropFilter: isIsland ? 'blur(22px) saturate(160%)' : 'none',
              border: isIsland
                ? '1px solid rgba(198, 167, 94, 0.32)'
                : '1px solid transparent',
              boxShadow: isIsland
                ? '0 20px 45px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgb(var(--sf-wash-rgb) / 0.06)'
                : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Left: Brand Logo + Mobile Menu */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ display: { md: 'none' }, color: 'var(--sf-copy)' }}
                aria-label="open navigation menu"
              >
                <MenuIcon />
              </IconButton>

              <Box
                component={RouterLink}
                to="/"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.1,
                  textDecoration: 'none',
                  color: 'var(--sf-ink)',
                }}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    bgcolor: 'rgba(198, 167, 94, 0.16)',
                    border: '1px solid rgba(198, 167, 94, 0.5)',
                    color: 'var(--sf-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <SportsSoccerIcon sx={{ fontSize: 18 }} />
                </Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--sf-ink)',
                  }}
                >
                  SportFolio
                </Typography>
              </Box>
            </Box>

            {/* Center: Desktop Navigation Links */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, alignItems: 'center' }}>
              {navItems.map((item) => {
                const isActive =
                  location.pathname === item.path ||
                  (item.matchPrefix && location.pathname.startsWith(item.matchPrefix));

                return (
                  <Box key={item.path} sx={{ position: 'relative' }}>
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 999,
                          backgroundColor: 'rgba(198, 167, 94, 0.18)',
                          border: '1px solid rgba(198, 167, 94, 0.4)',
                          zIndex: 0,
                        }}
                      />
                    )}
                    <Button
                      component={RouterLink}
                      to={item.path}
                      size="small"
                      aria-current={isActive ? 'page' : undefined}
                      sx={{
                        position: 'relative',
                        zIndex: 1,
                        borderRadius: 999,
                        color: isActive ? 'var(--sf-copy)' : 'rgb(var(--sf-wash-rgb) / 0.72)',
                        fontWeight: isActive ? 700 : 500,
                        px: 1.8,
                        py: 0.7,
                        '&:hover': { color: 'var(--sf-ink)', bgcolor: 'transparent' },
                      }}
                    >
                      {item.label}
                    </Button>
                  </Box>
                );
              })}
            </Box>

            {/* Right (Desktop): Install + Auth Account Pill */}
            <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 }, alignItems: 'center' }}>
              <IconButton
                aria-label="Light mode"
                aria-pressed={appearance.mode === 'light'}
                title={appearance.mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                onClick={appearance.toggleAppearance}
                className="sf-appearance-toggle"
                disableRipple
              >
                <span className="sf-appearance-track" aria-hidden="true">
                  <DarkModeOutlinedIcon />
                  <LightModeOutlinedIcon />
                  <span className="sf-appearance-thumb">
                    {appearance.mode === 'light' ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
                  </span>
                </span>
              </IconButton>
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
                {canShowInstall && (
                  <Button
                    variant="outlined"
                    color="secondary"
                    size="small"
                    startIcon={<InstallMobileIcon />}
                    onClick={handleInstallClick}
                    sx={{ borderRadius: 999 }}
                  >
                    Install
                  </Button>
                )}

                {currentUser ? (
                  <>
                    <Button
                      onClick={(e) => setMenuAnchor(e.currentTarget)}
                      sx={{
                        borderRadius: 999,
                        pl: 0.6,
                        pr: 1.6,
                        py: 0.4,
                        bgcolor: 'rgba(198, 167, 94, 0.14)',
                        border: '1px solid rgba(198, 167, 94, 0.35)',
                        color: 'var(--sf-copy)',
                        gap: 1,
                        '&:hover': { bgcolor: 'rgba(198, 167, 94, 0.24)' },
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 26,
                          height: 26,
                          bgcolor: '#C6A75E',
                          color: '#1F2A44',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                        }}
                      >
                        {currentUser.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography variant="caption" fontWeight={700} noWrap sx={{ maxWidth: 110 }}>
                        {currentUser.name.split(' ')[0]}
                      </Typography>
                    </Button>

                    <Menu
                      anchorEl={menuAnchor}
                      open={Boolean(menuAnchor)}
                      onClose={() => setMenuAnchor(null)}
                      PaperProps={{
                        sx: {
                          mt: 1,
                          minWidth: 200,
                          bgcolor: 'var(--sf-paper)',
                          color: 'var(--sf-ink)',
                          border: '1px solid rgba(198, 167, 94, 0.3)',
                        },
                      }}
                    >
                      <Box sx={{ px: 2, py: 1 }}>
                        <Typography variant="subtitle2" fontWeight={700}>
                          {currentUser.name}
                        </Typography>
                        <Chip
                          label={currentUser.role === 'scout' ? 'Scout / Org' : 'Athlete'}
                          size="small"
                          sx={{
                            mt: 0.5,
                            height: 20,
                            fontSize: '0.68rem',
                            bgcolor: 'rgba(198, 167, 94, 0.2)',
                            color: 'var(--sf-accent)',
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Divider sx={{ borderColor: 'rgba(198, 167, 94, 0.16)' }} />
                      <MenuItem
                        onClick={() => {
                          setMenuAnchor(null);
                          navigate(currentUser.role === 'scout' ? '/discover' : '/dashboard');
                        }}
                      >
                        <DashboardIcon fontSize="small" sx={{ mr: 1.5, color: 'var(--sf-accent)' }} />
                        {currentUser.role === 'scout' ? 'Scout Directory' : 'My Dashboard'}
                      </MenuItem>
                      <MenuItem onClick={handleLogout} sx={{ color: 'var(--sf-danger)' }}>
                        <LogoutIcon fontSize="small" sx={{ mr: 1.5 }} />
                        Sign Out
                      </MenuItem>
                    </Menu>
                  </>
                ) : (
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    color="secondary"
                    size="small"
                    sx={{ borderRadius: 999, fontWeight: 700, px: 2.2, py: 0.8 }}
                  >
                    Join / Sign In
                  </Button>
                )}
              </Box>

              {/* Right (Phone & Tablet): Quick Install Pill */}
              {canShowInstall && (
                <Button
                  variant="outlined"
                  color="secondary"
                  size="small"
                  startIcon={<InstallMobileIcon />}
                  onClick={handleInstallClick}
                  sx={{
                    display: { xs: 'inline-flex', md: 'none' },
                    borderRadius: 999,
                    px: 1.5,
                    py: 0.5,
                    fontSize: '0.75rem',
                  }}
                >
                  Install
                </Button>
              )}
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Spacer on inner pages */}
      {!isHome && <Box sx={{ height: 84 }} />}

      {/* Mobile / Tablet Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { md: 'none' } }}
        PaperProps={{ sx: { bgcolor: 'var(--sf-paper)', backgroundImage: 'none' } }}
      >
        <Box
          sx={{ width: 260, pt: 2, bgcolor: 'var(--sf-paper)', height: '100%', color: 'var(--sf-ink)' }}
          onClick={handleDrawerToggle}
        >
          <Typography variant="h6" fontWeight={800} color="var(--sf-accent)" sx={{ px: 2.5, pb: 1.5 }}>
            SportFolio
          </Typography>

          {currentUser && (
            <Box sx={{ px: 2.5, pb: 1.5 }}>
              <Typography variant="body2" fontWeight={700}>
                {currentUser.name}
              </Typography>
              <Typography variant="caption" color="var(--sf-accent)">
                {currentUser.role === 'scout' ? 'Scout / Organisation' : 'Athlete'}
              </Typography>
            </Box>
          )}

          <List>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton component={RouterLink} to={item.path}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
            {canShowInstall && (
              <ListItem disablePadding>
                <ListItemButton onClick={handleInstallClick}>
                  <ListItemText
                    primary="Install App"
                    primaryTypographyProps={{ color: 'var(--sf-accent)', fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>
            )}
            <ListItem disablePadding>
              {currentUser ? (
                <ListItemButton onClick={handleLogout}>
                  <ListItemText
                    primary="Sign Out"
                    primaryTypographyProps={{ color: 'var(--sf-danger)', fontWeight: 700 }}
                  />
                </ListItemButton>
              ) : (
                <ListItemButton component={RouterLink} to="/register">
                  <ListItemText
                    primary="Join / Sign In"
                    primaryTypographyProps={{ color: 'var(--sf-accent)', fontWeight: 700 }}
                  />
                </ListItemButton>
              )}
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* iOS Safari Add-to-Home-Screen Tip */}
      <Dialog
        open={iosTipOpen}
        onClose={() => setIosTipOpen(false)}
        PaperProps={{
          sx: {
            bgcolor: 'var(--sf-paper)',
            color: 'var(--sf-ink)',
            border: '1px solid rgba(198, 167, 94, 0.35)',
          },
        }}
      >
        <DialogTitle>Install SportFolio on iPhone / iPad</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'var(--sf-copy)', lineHeight: 1.7 }}>
            Tap the <strong>Share</strong> icon in Safari&apos;s toolbar, then tap{' '}
            <strong>Add to Home Screen</strong> to install SportFolio as an app.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIosTipOpen(false)} color="secondary" variant="contained">
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
