import { useRef, useState } from 'react';
import { Box } from '@mui/material';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function SpotlightCard({ children, sx = {}, dark = false }) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setMousePos({ x: px, y: py, active: true });
    x.set(px / rect.width - 0.5);
    y.set(py / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, active: false }));
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        height: '100%',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: '100%',
          overflow: 'hidden',
          borderRadius: 4,
          p: { xs: 3, md: 3.5 },
          bgcolor: dark ? 'rgb(var(--sf-panel-rgb) / 0.85)' : 'var(--sf-solid-card)',
          color: dark ? 'var(--sf-ink)' : '#1F2A44',
          border: dark
            ? '1px solid rgba(198, 167, 94, 0.25)'
            : '1px solid rgba(31, 42, 68, 0.12)',
          boxShadow: dark
            ? '0 20px 50px rgba(0, 0, 0, 0.35)'
            : '0 10px 30px rgba(31, 42, 68, 0.06)',
          transition: 'border-color 0.3s ease',
          '&:hover': {
            borderColor: 'var(--sf-accent)',
          },
          ...sx,
        }}
      >
        {/* Cursor-tracking Soft Gold Spotlight */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: mousePos.active ? 1 : 0,
            transition: 'opacity 0.35s ease',
            background: `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(198, 167, 94, ${
              dark ? '0.18' : '0.14'
            }), transparent 70%)`,
          }}
        />
        <Box sx={{ position: 'relative', zIndex: 1, height: '100%' }}>
          {children}
        </Box>
      </Box>
    </motion.div>
  );
}
