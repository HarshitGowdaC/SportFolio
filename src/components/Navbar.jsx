import { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import InstallMobileIcon from '@mui/icons-material/InstallMobile';
import { Link as RouterLink, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Discover Talent', path: '/discover' },
  { label: 'Player Dashboard', path: '/dashboard' },
  { label: 'Shortlist', path: '/shortlist' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <>
      <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
          <IconButton
            color="primary"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 1, display: { md: 'none' } }}
            aria-label="open menu"
          >
            <MenuIcon />
          </IconButton>

          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              textDecoration: 'none',
              color: 'primary.main',
              flexGrow: 1,
            }}
          >
            <SportsSoccerIcon fontSize="large" />
            <Typography variant="h6" fontWeight={700} noWrap>
              SportFolio
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                component={RouterLink}
                to={item.path}
                color={location.pathname === item.path ? 'primary' : 'inherit'}
                sx={{ fontWeight: location.pathname === item.path ? 700 : 500 }}
              >
                {item.label}
              </Button>
            ))}

            {installPrompt && (
              <Button
                variant="outlined"
                color="primary"
                startIcon={<InstallMobileIcon />}
                onClick={handleInstallClick}
              >
                Install App
              </Button>
            )}

            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              sx={{ ml: 1 }}
            >
              Register / Login
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { md: 'none' } }}
      >
        <Box sx={{ width: 250, pt: 2 }} onClick={handleDrawerToggle}>
          <Typography variant="h6" fontWeight={700} color="primary" sx={{ px: 2, pb: 1 }}>
            SportFolio
          </Typography>
          <List>
            {navItems.map((item) => (
              <ListItem key={item.path} disablePadding>
                <ListItemButton component={RouterLink} to={item.path}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}

            {installPrompt && (
              <ListItem disablePadding>
                <ListItemButton onClick={handleInstallClick}>
                  <ListItemText
                    primary="Install App"
                    primaryTypographyProps={{ color: 'primary', fontWeight: 600 }}
                  />
                </ListItemButton>
              </ListItem>
            )}

            <ListItem disablePadding>
              <ListItemButton component={RouterLink} to="/register">
                <ListItemText
                  primary="Register / Login"
                  primaryTypographyProps={{ color: 'primary', fontWeight: 700 }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
}