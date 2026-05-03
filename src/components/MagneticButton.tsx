import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { motion, HTMLMotionProps } from 'motion/react';

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  magneticStrength?: number;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({ 
  children, 
  className = "", 
  onClick, 
  magneticStrength = 0.4,
  ...props 
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "power3.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = el.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      const distance = Math.sqrt(x * x + y * y);
      if (distance < 120) {
        setIsHovered(true);
        xTo(x * magneticStrength);
        yTo(y * magneticStrength);
      } else {
        setIsHovered(false);
        xTo(0);
        yTo(0);
      }
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      xTo(0);
      yTo(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [magneticStrength]);

  return (
    <motion.button
      ref={buttonRef}
      className={`relative overflow-hidden transition-colors ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <motion.div 
        className="absolute inset-0 bg-brand-black"
        initial={{ y: "100%" }}
        animate={{ y: isHovered ? "0%" : "100%" }}
        transition={{ duration: 0.4, ease: "circOut" }}
      />
      
      {/* Gooey Blob for liquid feel */}
      <div className="absolute inset-0 pointer-events-none" style={{ filter: 'url(#goo)' }}>
        <motion.div 
          className="absolute rounded-full bg-brand-black"
          initial={{ scale: 0, x: "-50%", y: "100%" }}
          animate={{ 
            scale: isHovered ? 1.5 : 0, 
            x: isHovered ? ["-20%", "20%", "-20%"] : "-50%",
            y: isHovered ? "-20%" : "100%" 
          }}
          transition={{ 
            scale: { duration: 0.4 },
            x: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 0.4 }
          }}
          style={{ width: '100%', height: '100%', left: '25%', top: '0' }}
        />
      </div>

      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
    </motion.button>
  );
};

export default MagneticButton;
