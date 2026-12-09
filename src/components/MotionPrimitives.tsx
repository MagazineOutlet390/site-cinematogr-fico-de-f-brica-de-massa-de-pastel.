import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const KOWALSKI_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.8 };
export const SPRING_GENTLE = { type: 'spring' as const, stiffness: 260, damping: 28, mass: 0.9 };

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * TextReveal animates via compositor properties (transform + opacity) only.
 * Text remains immediately present in the semantic DOM for SEO crawlers and screen readers.
 */
export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = '',
  delay = 0,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: KOWALSKI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ImageMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * ImageMaskReveal uses GPU-composited scale/opacity settle without hiding content from DOM.
 */
export const ImageMaskReveal: React.FC<ImageMaskRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.975 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: KOWALSKI_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({ children, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: KOWALSKI_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
