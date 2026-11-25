import { useRef, useState } from 'react';
import { Box } from '@mui/material';

export default function VideoBackground({ children, minHeight = '82vh' }) {
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const isTransitioning = useRef(false);

  const [activeLayer, setActiveLayer] = useState('A'); // 'A' or 'B'
  const [opacityA, setOpacityA] = useState(1);
  const [opacityB, setOpacityB] = useState(0);

  const handleTimeUpdate = (layer) => {
    const currentVideo = layer === 'A' ? videoARef.current : videoBRef.current;
    const nextVideo = layer === 'A' ? videoBRef.current : videoARef.current;

    if (!currentVideo || !nextVideo || !currentVideo.duration) return;

    // Start crossfade 0.9s before the clip ends
    const timeLeft = currentVideo.duration - currentVideo.currentTime;
    if (timeLeft <= 0.9 && !isTransitioning.current && activeLayer === layer) {
      isTransitioning.current = true;
      nextVideo.currentTime = 0;
      nextVideo.play().catch(() => {});

      if (layer === 'A') {
        setActiveLayer('B');
        setOpacityB(1);
        setTimeout(() => {
          setOpacityA(0);
          isTransitioning.current = false;
        }, 850);
      } else {
        setActiveLayer('A');
        setOpacityA(1);
        setTimeout(() => {
          setOpacityB(0);
          isTransitioning.current = false;
        }, 850);
      }
    }
  };

  const baseVideoSx = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    minWidth: '100%',
    minHeight: '100%',
    width: 'auto',
    height: 'auto',
    transform: 'translate(-50%, -50%)',
    objectFit: 'cover',
    transition: 'opacity 0.85s ease-in-out',
    '@media (prefers-reduced-motion: reduce)': {
      display: 'none',
    },
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight,
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        bgcolor: '#160f0a',
      }}
    >
      {/* Layer A */}
      <Box
        ref={videoARef}
        component="video"
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate('A')}
        sx={{
          ...baseVideoSx,
          opacity: opacityA,
          zIndex: activeLayer === 'A' ? 1 : 0,
        }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </Box>

      {/* Layer B */}
      <Box
        ref={videoBRef}
        component="video"
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate('B')}
        sx={{
          ...baseVideoSx,
          opacity: opacityB,
          zIndex: activeLayer === 'B' ? 1 : 0,
        }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </Box>

      {/* Warm dark-bronze overlay for text contrast */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(19, 26, 43, 0.86) 0%, rgba(31, 42, 68, 0.68) 100%)',
          zIndex: 2,
        }}
      />

      {/* Foreground content */}
      <Box sx={{ position: 'relative', zIndex: 3, width: '100%' }}>
        {children}
      </Box>
    </Box>
  );
}
