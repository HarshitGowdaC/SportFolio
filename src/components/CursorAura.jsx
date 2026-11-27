import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorAura() {
  const [cursorLabel, setCursorLabel] = useState('');
  const [isPointer, setIsPointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const auraX = useSpring(cursorX, { stiffness: 140, damping: 24 });
  const auraY = useSpring(cursorY, { stiffness: 140, damping: 24 });
  const dotX = useSpring(cursorX, { stiffness: 600, damping: 32 });
  const dotY = useSpring(cursorY, { stiffness: 600, damping: 32 });

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const labelEl = target.closest('[data-cursor]');
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor') || '');
        setIsPointer(false);
        return;
      }

      setCursorLabel('');
      setIsPointer(Boolean(target.closest('a, button, [role="button"]')));
    };

    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  const hasLabel = Boolean(cursorLabel);

  return (
    <Box sx={{ display: { xs: 'none', md: 'block' }, pointerEvents: 'none' }}>
      <motion.div
        animate={{
          width: hasLabel ? 76 : isPointer ? 56 : 42,
          height: hasLabel ? 30 : isPointer ? 56 : 42,
          backgroundColor: hasLabel
            ? 'rgba(198, 167, 94, 0.92)'
            : isPointer
            ? 'rgba(198, 167, 94, 0.12)'
            : 'rgba(198, 167, 94, 0.04)',
          borderColor: hasLabel ? '#F3D778' : 'rgba(198, 167, 94, 0.55)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
          borderRadius: 999,
          border: '1px solid rgba(198, 167, 94, 0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1500,
        }}
      >
        {hasLabel && (
          <Typography
            variant="caption"
            sx={{
              color: '#131A2B',
              fontWeight: 800,
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
            }}
          >
            {cursorLabel}
          </Typography>
        )}
      </motion.div>

      {!hasLabel && (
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
      )}
    </Box>
  );
}