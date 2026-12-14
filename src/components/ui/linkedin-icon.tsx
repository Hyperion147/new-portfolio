import { motion, type Variants } from "motion/react";

const iconVariants: Variants = {
  normal: {
    scale: 1,
    rotate: 0,
  },
  animate: {
    scale: [1, 1.06, 1],
    rotate: 0,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

const mainPathVariants: Variants = {
  normal: {
    pathLength: 1,
    opacity: 1,
  },
  animate: {
    pathLength: [0.3, 1],
    opacity: [0.6, 1],
    transition: {
      duration: 0.6,
      ease: "easeInOut",
    },
  },
};

const secondaryVariants: Variants = {
  normal: {
    pathLength: 1,
    opacity: 1,
  },
  animate: {
    pathLength: [0, 1],
    opacity: [0, 1],
    transition: {
      duration: 0.45,
      delay: 0.12,
      ease: "easeInOut",
    },
  },
};

export function LinkedinIcon() {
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
          d="M16 8a6 6 0 0 1 6 6v7h-4v-7 a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7 a6 6 0 0 1 6-6z"
          variants={mainPathVariants}
        />
        <motion.rect width="4" height="12" x="2" y="9" variants={secondaryVariants} />
        <motion.circle cx="4" cy="4" r="2" variants={secondaryVariants} />
      </motion.svg>
    </span>
  );
}
