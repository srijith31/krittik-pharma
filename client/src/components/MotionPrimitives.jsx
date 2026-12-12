import React from 'react';
import { motion } from 'framer-motion';

export const EASE_LUXURY = [0.22, 1, 0.36, 1];

export function FadeUp({
  children,
  delay = 0,
  y = 18,
  duration = 0.6,
  className = '',
  style,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function MaskReveal({
  children,
  delay = 0,
  duration = 0.75,
  className = '',
  style,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration, delay, ease: EASE_LUXURY }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function LineReveal({ delay = 0, className = '', style }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: EASE_LUXURY }}
      className={className}
      style={{ transformOrigin: 'left center', ...style }}
    />
  );
}

export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0.04,
  className = '',
  style,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', style }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE_LUXURY },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: EASE_LUXURY }}
    >
      {children}
    </motion.div>
  );
}
