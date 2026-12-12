import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  style = {},
  ...props
}) => {
  const baseStyle = {
    minHeight: '44px',
    padding: '0.68rem 1.6rem',
    borderRadius: 'var(--radius-sm)',
    fontWeight: '600',
    fontSize: '0.94rem',
    lineHeight: 1.25,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontFamily: 'inherit',
    outline: 'none',
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
    ...style,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #000080 0%, #001f99 100%)',
      color: '#FFFFFF',
      border: '2px solid transparent',
      boxShadow: '0 4px 16px rgba(0, 0, 128, 0.32)',
    },
    secondary: {
      background: 'linear-gradient(135deg, #001f99 0%, #0033aa 100%)',
      color: '#FFFFFF',
      border: '2px solid transparent',
      boxShadow: '0 4px 14px rgba(0, 31, 153, 0.28)',
    },
    outline: {
      background: 'transparent',
      border: '2px solid #000080',
      color: '#000080',
      boxShadow: 'none',
    },
    gold: {
      background: '#FFB300',
      color: '#0a1128',
      border: '2px solid #FFB300',
      boxShadow: '0 4px 16px rgba(255, 179, 0, 0.35)',
      fontWeight: '700',
    },
  };

  const combinedStyle = { ...baseStyle, ...(variants[variant] || variants.primary) };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      style={combinedStyle}
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.015, y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
