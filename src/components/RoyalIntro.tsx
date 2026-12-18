import { motion, AnimatePresence } from 'framer-motion';
import { Crown } from 'lucide-react';
import { useEffect, useState } from 'react';

export function RoyalIntro({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 800);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'linear-gradient(135deg, #28070e 0%, #480b18 50%, #28070e 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Animated ornamental borders */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            style={{
              position: 'absolute',
              inset: '40px',
              border: '1px solid rgba(232, 185, 94, 0.4)',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: '20px',
                border: '1px solid rgba(232, 185, 94, 0.2)',
              }}
            />
          </motion.div>

          {/* Radial glow effect */}
          <div
            style={{
              position: 'absolute',
              width: '600px',
              height: '600px',
              background: 'radial-gradient(circle, rgba(232, 185, 94, 0.15) 0%, transparent 70%)',
              filter: 'blur(60px)',
            }}
          />

          {/* Main content container */}
          <div
            style={{
              position: 'relative',
              textAlign: 'center',
              color: '#faf5e9',
              zIndex: 2,
            }}
          >
            {/* Crown icon with animation */}
            <motion.div
              initial={{ y: -50, opacity: 0, scale: 0.5 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: '32px',
              }}
            >
              <motion.div
                animate={{
                  rotate: [0, -5, 5, -5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  delay: 1,
                  ease: 'easeInOut',
                }}
              >
                <Crown
                  size={72}
                  strokeWidth={1.2}
                  style={{ color: '#e8b95e' }}
                />
              </motion.div>
            </motion.div>

            {/* Logo with staggered animation */}
            <div style={{ overflow: 'hidden' }}>
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: '28px',
                }}
              >
                <motion.img
                  src="/images/logo.PNG"
                  alt="Bunny Guruji Logo"
                  animate={{
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    maxWidth: 'min(80vw, 500px)',
                    height: 'auto',
                    filter: 'drop-shadow(0 4px 20px rgba(232, 185, 94, 0.3))',
                  }}
                />
              </motion.div>
            </div>

            {/* Decorative line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '240px', opacity: 1 }}
              transition={{
                duration: 1,
                delay: 0.8,
                ease: 'easeOut',
              }}
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, transparent, #c9a45c, transparent)',
                margin: '28px auto',
              }}
            />

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 1.2,
              }}
              style={{
                fontFamily: 'var(--serif)',
                fontSize: 'clamp(14px, 2vw, 18px)',
                fontWeight: 400,
                color: '#e8ddcc',
                letterSpacing: '0.12em',
                margin: 0,
                fontStyle: 'italic',
              }}
            >
              Where Memories Find Their Frame
            </motion.p>

            {/* Decorative flourishes */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 1.6,
              }}
              style={{
                marginTop: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                color: '#c9a45c',
                fontSize: '24px',
              }}
            >
              <span>❧</span>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#c9a45c',
                }}
              />
              <span style={{ transform: 'rotate(180deg)', display: 'inline-block' }}>❧</span>
            </motion.div>
          </div>

          {/* Particle effects */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                y: [
                  Math.random() * window.innerHeight,
                  Math.random() * window.innerHeight - 100,
                ],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 1.5,
                repeat: Infinity,
                repeatDelay: Math.random() * 2,
              }}
              style={{
                position: 'absolute',
                width: '2px',
                height: '2px',
                background: '#e8b95e',
                borderRadius: '50%',
                boxShadow: '0 0 8px rgba(232, 185, 94, 0.8)',
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
