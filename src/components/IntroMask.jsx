import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TcongsLogo from './TcongsLogo';
import './IntroMask.css';

export default function IntroMask() {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setActive(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="intro-mask-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          <div className="mask-content-box">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <TcongsLogo size="large" />
            </motion.div>

            <motion.div
              className="mask-divider"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            />

            <motion.p
              className="mask-tagline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              Smart Digital Solutions for Modern Businesses
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
