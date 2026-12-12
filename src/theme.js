import { createTheme } from '@mui/material/styles';

const themeOptions = {
  palette: {
    primary: {
      main: '#1F2A44',
      light: '#34456E',
      dark: '#131A2B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C6A75E',
      light: '#DEC68B',
      dark: '#9C803F',
      contrastText: '#1F2A44',
    },
    background: {
      default: '#070B14',
      paper: '#0D1322',
    },
    text: {
      primary: '#FFFFFF',
      secondary: 'rgba(232, 220, 200, 0.78)',
    },
    divider: 'rgba(31, 42, 68, 0.10)',
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    h1: {
      fontFamily: '"Syne", sans-serif',
      fontWeight: 700,
      fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)',
      lineHeight: 1.08,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontFamily: '"Syne", sans-serif',
      fontWeight: 700,
      fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)',
      lineHeight: 1.14,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: '"Syne", sans-serif',
      fontWeight: 700,
      fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)',
      lineHeight: 1.2,
      letterSpacing: '-0.015em',
    },
    h4: { fontFamily: '"Syne", sans-serif', fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontFamily: '"Syne", sans-serif', fontWeight: 700 },
    h6: { fontFamily: '"Inter", sans-serif', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: {
          overflowX: 'hidden',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
      },
    },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 10,
          padding: '9px 20px',
          transition: 'all 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
        },
        containedPrimary: {
          backgroundColor: '#1F2A44',
          '&:hover': {
            backgroundColor: '#131A2B',
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px -6px rgba(31, 42, 68, 0.35)',
          },
        },
        containedSecondary: {
          backgroundColor: '#C6A75E',
          color: '#1F2A44',
          '&:hover': {
            backgroundColor: '#D4B66E',
            transform: 'translateY(-1px)',
            boxShadow: '0 8px 20px -6px rgba(198, 167, 94, 0.45)',
          },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(31, 42, 68, 0.10)',
          boxShadow: '0 2px 12px rgba(31, 42, 68, 0.04)',
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundColor: 'var(--sf-solid-card)',
          border: '1px solid rgba(31, 42, 68, 0.10)',
          boxShadow: '0 2px 12px rgba(31, 42, 68, 0.04)',
          transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease, border-color 0.28s ease',
        },
      },
    },
  },
};

export const themes = {
  dark: createTheme(themeOptions),
  light: createTheme(themeOptions, {
    palette: {
      mode: 'light',
      secondary: {
        main: '#634019',
        light: '#8b5e32',
        dark: '#513317',
        contrastText: '#fff8eb',
      },
      error: { main: '#a32432' },
      success: { main: '#296044' },
      warning: { main: '#8a4b15' },
      info: { main: '#235c78' },
      background: { default: '#e6dac6', paper: '#f7eedf' },
      text: { primary: '#192538', secondary: '#3e495d' },
    },
  }),
};
