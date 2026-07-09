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
  let pastelStyle = "bg-white border-primary/10 text-primary hover:border-accent/40";
  if (label.includes("Wedding Cake")) {
    pastelStyle = "bg-[#FDF2F8] border-[#FBCFE8]/40 text-[#BE185D] hover:border-[#BE185D]/40";
  } else if (label.includes("Birthday Cake")) {
    pastelStyle = "bg-[#FFF7ED] border-[#FED7AA]/40 text-[#C2410C] hover:border-[#C2410C]/40";
  } else if (label.includes("Anniversary Cake")) {
    pastelStyle = "bg-[#FFF1F2] border-[#FECDD3]/40 text-[#BE123C] hover:border-[#BE123C]/40";
  } else if (label.includes("Photo Cake")) {
    pastelStyle = "bg-[#FEFCE8] border-[#FEF08A]/40 text-[#854D0E] hover:border-[#854D0E]/40";
  } else if (label.includes("Cookies")) {
    pastelStyle = "bg-[#F0FDF4] border-[#BBF7D0]/40 text-[#15803D] hover:border-[#15803D]/40";
  } else if (label.includes("Bread & Pastries")) {
    pastelStyle = "bg-[#F0F9FF] border-[#BAE6FD]/40 text-[#0369A1] hover:border-[#0369A1]/40";
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium font-body transition-all duration-300 whitespace-nowrap cursor-pointer border-2 ${
        active
          ? "bg-accent text-white border-accent shadow-lg shadow-accent/25"
          : `${pastelStyle} shadow-sm`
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
