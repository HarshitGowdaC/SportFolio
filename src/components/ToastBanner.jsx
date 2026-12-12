import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from '../context/useAppContext';

export default function ToastBanner() {
  const { toast } = useAppContext();

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 28,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1800,
        pointerEvents: 'none',
      }}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              backgroundColor: 'rgb(var(--sf-bar-rgb) / 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(198, 167, 94, 0.45)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
            }}
          >
            <CheckCircleIcon sx={{ color: 'var(--sf-accent)', fontSize: 18 }} />
            <Typography variant="body2" fontWeight={600} sx={{ color: 'var(--sf-ink)', whiteSpace: 'nowrap' }}>
              {toast.message}
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}