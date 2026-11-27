import { Box, Container, Typography, Stack, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        zIndex: 2,
        background: 'linear-gradient(to top, rgba(7, 11, 20, 0.96) 35%, rgba(7, 11, 20, 0) 100%)',
        color: '#E8DCC8',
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
              sx={{ fontFamily: '"Syne", sans-serif', fontWeight: 700, color: '#FFFFFF' }}
            >
              SportFolio
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(232, 220, 200, 0.65)', mt: 0.5 }}>
              Discovering potential beyond geography. Built for athletes, coaches, and scouts.
            </Typography>
            </Container>
    </Box>
  );
}