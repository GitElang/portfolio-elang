"use client"; // Wajib karena kita pakai Framer Motion yang butuh browser client
import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface FadeInViewProps {
  children: ReactNode;
  delay?: number;
}

export const FadeInView = ({ children, delay = 0 }: FadeInViewProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }} // Posisi awal (bawah)
      animate={isInView ? { opacity: 1, y: 0 } : {}} // Posisi akhir
      transition={{ 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1], // Kurva bezier untuk animasi smooth
        delay 
      }}
    >
      {children}
    </motion.div>
  );
};