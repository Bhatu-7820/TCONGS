import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TcongsLogo from './TcongsLogo';
import './SectionTransition.css';

export default function SectionTransition({ active, targetName }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="section-transition-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.div
            className="transition-card"
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.02, opacity: 0, y: -5 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <TcongsLogo size="small" />
            {targetName && <span className="transition-target-label">{targetName}</span>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
