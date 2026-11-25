import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1F2A44',      // Deep Navy
      light: '#34456E',
      dark: '#131A2B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C6A75E',      // Soft Gold
      light: '#DEC68B',
      dark: '#9C803F',
      contrastText: '#1F2A44',
    },
    background: {
      default: '#FAF6F0',   // Light Warm Ivory
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1F2A44',
      secondary: '#4A5568',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 18px',
        },
        containedPrimary: {
          backgroundColor: '#1F2A44',
          '&:hover': {
            backgroundColor: '#131A2B',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          border: '1px solid #E8DCC8',
        },
      },
    },
  },
});

export default theme;