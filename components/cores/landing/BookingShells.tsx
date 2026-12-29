"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MobileBookingFullscreen({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[100] bg-[#fbfaf8] text-[#17152c]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Agendamento Beautyhaus"
        className="flex h-[100dvh] flex-col"
      >
        {children}
      </div>
    </motion.div>
  );
}

export function DesktopBookingModal({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17152c]/75 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="h-[min(90dvh,900px)] w-full max-w-5xl overflow-hidden rounded-[28px] bg-[#fbfaf8] text-[#17152c] shadow-2xl"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agendamento Beautyhaus"
          className="flex h-full flex-col"
        >
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
