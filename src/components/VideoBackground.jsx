import { useRef, useState } from 'react';
import { Box } from '@mui/material';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from 'framer-motion';

export default function VideoBackground() {
  const videoARef = useRef(null);
  const videoBRef = useRef(null);
  const isTransitioning = useRef(false);

  const [activeLayer, setActiveLayer] = useState('A');
  const [opacityA, setOpacityA] = useState(1);
  const [opacityB, setOpacityB] = useState(0);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 22 });
  const videoX = useTransform(smoothX, [-0.5, 0.5], ['-1.8%', '1.8%']);
  const videoY = useTransform(smoothY, [-0.5, 0.5], ['-1.8%', '1.8%']);

  // Scroll-driven zoom & orb drift
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const scrollScale = useTransform(smoothScroll, [0, 1], [1.02, 1.18]);
  const orbX = useTransform(smoothScroll, [0, 0.5, 1], ['10%', '-25%', '15%']);
  const orbY = useTransform(smoothScroll, [0, 0.5, 1], ['-10%', '35%', '65%']);

  const handleTimeUpdate = (layer) => {
    const currentVideo = layer === 'A' ? videoARef.current : videoBRef.current;
    const nextVideo = layer === 'A' ? videoBRef.current : videoARef.current;

    if (!currentVideo || !nextVideo || !currentVideo.duration) return;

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
    minWidth: '106%',
    minHeight: '106%',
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
      onMouseMove={(e) => {
        mouseX.set(e.clientX / window.innerWidth - 0.5);
        mouseY.set(e.clientY / window.innerHeight - 0.5);
      }}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        bgcolor: '#0D1322',
        pointerEvents: 'none',
      }}
    >
      {/* Scroll + Mouse Reactive Video */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-3%',
          x: videoX,
          y: videoY,
          scale: scrollScale,
        }}
      >
        <Box
          ref={videoARef}
          component="video"
          autoPlay
          muted
          playsInline
          preload="auto"
          onTimeUpdate={() => handleTimeUpdate('A')}
          sx={{ ...baseVideoSx, opacity: opacityA, zIndex: activeLayer === 'A' ? 1 : 0 }}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </Box>
        <Box
          ref={videoBRef}
          component="video"
          muted
          playsInline
          preload="auto"
          onTimeUpdate={() => handleTimeUpdate('B')}
          sx={{ ...baseVideoSx, opacity: opacityB, zIndex: activeLayer === 'B' ? 1 : 0 }}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </Box>
      </motion.div>

      {/* Scroll-Driven Soft Gold Atmospheric Glow */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          x: orbX,
          y: orbY,
          width: '52vw',
          height: '52vw',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(198,167,94,0.22) 0%, rgba(198,167,94,0) 68%)',
          filter: 'blur(55px)',
          zIndex: 1,
        }}
      />

      {/* Deep Navy Atmospheric Vignette */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 65% 40%, rgba(19, 26, 43, 0.42) 0%, rgba(13, 19, 34, 0.86) 80%)',
          zIndex: 2,
        }}
      />

      {/* Film Grain Texture */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.065,
          zIndex: 3,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </Box>
  );
}