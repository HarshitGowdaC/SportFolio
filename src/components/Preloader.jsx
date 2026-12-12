import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(
    () => !sessionStorage.getItem('sportfolio_loaded')
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            sessionStorage.setItem('sportfolio_loaded', 'true');
            setVisible(false);
          }, 220);
          return 100;
        }
        return Math.min(prev + Math.floor(Math.random() * 14) + 8, 100);
      });
    }, 55);

    return () => clearInterval(interval);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'var(--sf-canvas)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ textAlign: 'center', width: '100%', maxWidth: 280 }}
          >
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: 'var(--sf-ink)',
                mb: 2,
              }}
            >
              SPORT<Box component="span" sx={{ color: 'var(--sf-accent)' }}>FOLIO</Box>
            </Typography>

            {/* Hairline Gold Progress Bar */}
            <Box
              sx={{
                width: '100%',
                height: 2,
                bgcolor: 'rgb(var(--sf-copy-rgb) / 0.14)',
                borderRadius: 2,
                overflow: 'hidden',
                mb: 1.5,
              }}
            >
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #C6A75E, var(--sf-accent-bright))',
                }}
              />
            </Box>

            <Typography
              variant="caption"
              sx={{
                color: 'var(--sf-accent)',
                fontWeight: 700,
                letterSpacing: '0.18em',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {progress}%
            </Typography>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}