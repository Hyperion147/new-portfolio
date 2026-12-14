import { motion, type Variants } from "motion/react";

const iconVariants: Variants = {
  normal: { scale: 1, rotate: 0 },
  animate: {
    scale: [1, 1.04, 0.98, 1],
    rotate: [0, -2, 2, 0],
    transition: { duration: 1.1, ease: "easeInOut", repeat: 0 },
  },
};

const strokeVariants: Variants = {
  normal: { pathLength: 1, opacity: 1 },
  animate: (i: number) => ({
    pathLength: [0.9, 1, 1],
    opacity: [0.7, 1, 1],
    transition: {
      duration: 0.9,
      ease: "easeInOut",
      delay: i * 0.12,
    },
  }),
};

const lineVariants: Variants = {
  normal: { opacity: 1, y: 0, scaleX: 1 },
  animate: (i: number) => ({
    opacity: [0.6, 1, 1],
    y: [1.5, -1, 0],
    scaleX: [0.9, 1.05, 1],
    transition: {
      duration: 0.9,
      ease: "easeInOut",
      delay: 0.2 + i * 0.1,
    },
  }),
};

export function BookOpenTextIcon() {
  return (
    <span className="inline-flex items-center justify-center" aria-hidden="true">
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={iconVariants}
      >
        <motion.path
          d="M12 7v14"
          variants={strokeVariants}
          custom={0}
        />
        <motion.path
          d="M16 12h2"
          variants={lineVariants}
          custom={0}
        />
        <motion.path
          d="M16 8h2"
          variants={lineVariants}
          custom={1}
        />
        <motion.path
          d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
          variants={strokeVariants}
          custom={1}
        />
        <motion.path
          d="M6 12h2"
          variants={lineVariants}
          custom={2}
        />
        <motion.path
          d="M6 8h2"
          variants={lineVariants}
          custom={3}
        />
      </motion.svg>
    </span>
  );
}
