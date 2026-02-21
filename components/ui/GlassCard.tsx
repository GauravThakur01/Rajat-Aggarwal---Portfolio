import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      className={`glassmorphism rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 transition-all duration-300 ${
        hover ? 'hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
