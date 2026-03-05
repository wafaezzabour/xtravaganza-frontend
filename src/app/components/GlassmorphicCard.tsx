import { ReactNode, CSSProperties } from 'react';

interface GlassmorphicCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  style?: CSSProperties;
}

export function GlassmorphicCard({ children, className = '', glowColor, style }: GlassmorphicCardProps) {
  const borderStyle = glowColor
    ? { border: `2px solid ${glowColor}`, boxShadow: `0 0 20px ${glowColor}40` }
    : {};

  return (
    <div
      className={`backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10 ${className}`}
      style={{ ...borderStyle, ...style }}
    >
      {children}
    </div>
  );
}