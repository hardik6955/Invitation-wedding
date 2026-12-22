import React, { useRef } from 'react';

interface SpecularFoilCardProps {
  enabled: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Adds a subtle warm gold foil sheen tracking pointer coordinates via direct DOM styles
 * (zero React state re-renders, compositor-friendly opacity/transform).
 */
export const SpecularFoilCard: React.FC<SpecularFoilCardProps> = ({
  enabled,
  children,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !hostRef.current || !sheenRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    sheenRef.current.style.opacity = '1';
    sheenRef.current.style.background = `radial-gradient(circle 240px at ${xPct}% ${yPct}%, rgba(245, 217, 139, 0.22), rgba(212, 175, 55, 0.08) 45%, transparent 72%)`;
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
    >
      {children}
      {enabled && (
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 z-30"
        />
      )}
    </div>
  );
};
