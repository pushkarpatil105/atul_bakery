"use client";

import { motion } from "framer-motion";

interface CategoryChipProps {
  label: string;
  count: number;
  active?: boolean;
  onClick?: () => void;
}

export function CategoryChip({
  label,
  count,
  active = false,
  onClick,
}: CategoryChipProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium font-body transition-all duration-300 whitespace-nowrap cursor-pointer border-2 ${
        active
          ? "bg-accent text-white border-accent shadow-lg shadow-accent/25"
          : "bg-white text-primary border-primary/10 hover:border-accent/40 hover:text-accent shadow-sm"
      }`}
    >
      <span>{label}</span>
      <span
        className={`text-xs px-2 py-0.5 rounded-full ${
          active
            ? "bg-white/20 text-white"
            : "bg-primary/5 text-primary-light"
        }`}
      >
        {count}
      </span>
    </motion.button>
  );
}
