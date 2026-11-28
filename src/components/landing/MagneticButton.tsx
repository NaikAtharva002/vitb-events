import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantStyle =
    variant === 'primary'
      ? 'bg-white text-[#080A12] hover:bg-[#F1F3FF] shadow-[0_8px_30px_rgba(83,109,255,0.28)]'
      : variant === 'secondary'
      ? 'bg-white/[0.06] text-white border border-white/15 hover:bg-white/[0.11] hover:border-white/25 backdrop-blur-md'
      : 'bg-transparent text-white/80 hover:text-white';

  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-semibold tracking-[-0.01em] transition-colors duration-200 active:scale-[0.98] select-none whitespace-nowrap',
    variantStyle,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = to ? (
    <Link to={to} className={classes} aria-label={ariaLabel}>
      {children}
    </Link>
  ) : href ? (
    <a href={href} className={classes} aria-label={ariaLabel}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
};
