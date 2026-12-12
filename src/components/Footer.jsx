import { Box, Container, Typography, Stack, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Footer() {
  return (
    <Box
      component="Footer"
      sx={{
        position: 'relative',
        zIndex: 2,
        background: 'linear-gradient(to top, rgb(var(--sf-canvas-rgb) / 0.96) 35%, rgb(var(--sf-canvas-rgb) / 0) 100%)',
        color: 'var(--sf-copy)',
        pt: 8,
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            pt: 4,
            borderTop: '1px solid rgba(198, 167, 94, 0.18)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 3,
          }}
        />
            <Typography
              variant="h6"
              sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, color: 'var(--sf-ink)' }}
            >
              SportFolio
            </Typography>
            <Typography variant="body2" sx={{ color: 'var(--sf-muted)', mt: 0.5 }}>
              Discovering potential beyond geography. Built for athletes, coaches, and scouts.
            </Typography>
            </Container>
    </Box>
  );
}