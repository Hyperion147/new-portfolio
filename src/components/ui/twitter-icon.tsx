import { motion, type Variants } from "motion/react";

const svgVariants: Variants = {
  normal: { y: 0, scale: 1, rotate: 0 },
  animate: {
    y: [0, -4, 0, -2, 0],
    scale: [1, 1.08, 0.95, 1],
    rotate: [0, -2, 2, 0],
    transition: { duration: 1.2, ease: "easeInOut" },
  },
};

const pathVariants: Variants = {
  normal: { opacity: 1, scale: 1 },
  animate: {
    opacity: [0.9, 1, 1],
    scale: [1, 1.12, 1],
    transition: { duration: 0.8, ease: "easeOut", delay: 0.15 },
  },
};

export function TwitterIcon() {
  return (
    <span className="inline-flex items-center justify-center" aria-hidden="true">
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        stroke="currentColor"
        fill="currentColor"
        viewBox="0 0 512 512"
        height={20}
        width={20}
        variants={svgVariants}
      >
        <motion.path
          d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"
          variants={pathVariants}
        />
      </motion.svg>
    </span>
  );
}
