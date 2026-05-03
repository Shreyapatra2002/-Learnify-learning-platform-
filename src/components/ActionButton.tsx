import { motion, HTMLMotionProps } from "motion/react";
import React from "react";

interface ActionButtonProps extends HTMLMotionProps<"button"> {
  animateEntrance?: boolean;
}

export default function ActionButton({ 
  children, 
  className = "", 
  animateEntrance = true,
  ...props
}: ActionButtonProps) {
  
  return (
    <motion.button
      {...props}
      initial={animateEntrance ? { opacity: 0, y: 20 } : (props.initial || false)}
      whileInView={animateEntrance ? { opacity: 1, y: 0 } : (props.whileInView || false)}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] 
      }}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className={`relative overflow-hidden group cursor-pointer transition-all duration-300 ${
        className.includes('bg-brand-yellow') ? 'hover:shadow-[0_0_30px_rgba(255,214,0,0.6)]' : ''
      } ${
        className.includes('bg-white') && className.includes('border') ? 'hover:bg-brand-black hover:text-white' : ''
      } ${className}`}
    >
      {/* Gooey Layer for black buttons */}
      {className.includes('neo-black') || className.includes('bg-[#1a1a0d]') || className.includes('bg-brand-black') || className.includes('bg-[#1a1a1a]') ? (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ filter: 'url(#goo)' }}>
          <motion.div 
            className="absolute rounded-full bg-brand-yellow/60 blur-md"
            variants={{
              hover: {
                x: ["-50%", "150%", "-50%"],
                transition: { 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "linear"
                }
              }
            }}
            style={{ width: '100px', height: '100px', top: 'calc(50% - 50px)', left: '0' }}
          />
        </div>
      ) : null}

      {/* Shine Effect Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full"
          initial={{ x: "-100%" }}
          whileHover={{ 
            x: "200%",
            transition: { duration: 0.6, ease: "easeInOut" }
          }}
        />
      </div>

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
