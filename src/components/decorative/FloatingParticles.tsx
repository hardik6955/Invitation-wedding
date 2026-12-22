import React, { useMemo } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FloatingParticlesProps {
  count?: number;
  variant?: 'gold' | 'petals';
  className?: string;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 14,
  variant = 'gold',
  className = '',
}) => {
  const reducedMotion = useReducedMotion();

  const items = useMemo(() => {
    // Deterministic seeded positions so renders never flicker
    return Array.from({ length: count }, (_, i) => {
      const left = ((i * 37 + 11) % 94) + 3;
      const delay = ((i * 1.7) % 9).toFixed(2);
      const duration = (11 + (i % 6) * 2.2).toFixed(1);
      const size = variant === 'petals' ? 8 + (i % 5) * 2 : 3 + (i % 4) * 1.4;
      const topOffset = ((i * 23) % 85) + 5;
      return { left, delay, duration, size, topOffset };
    });
  }, [count, variant]);

  if (reducedMotion) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {items.map((p, idx) =>
        variant === 'petals' ? (
          <span
            key={idx}
            className="absolute block rounded-tl-full rounded-br-full"
            style={{
              left: `${p.left}%`,
              top: '-6%',
              width: `${p.size}px`,
              height: `${p.size * 1.35}px`,
              background:
                idx % 3 === 0
                  ? 'linear-gradient(135deg, #F5D98B, #B8860B)'
                  : idx % 3 === 1
                    ? 'linear-gradient(135deg, #D4AF37, #B8860B)'
                    : 'linear-gradient(135deg, #0B6B50, #064E3B)',
              opacity: 0.7,
              animation: `petal-drift ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ) : (
          <span
            key={idx}
            className="absolute rounded-full bg-[#F5D98B]"
            style={{
              left: `${p.left}%`,
              top: `${p.topOffset}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: 0.42,
              boxShadow: '0 0 8px rgba(245, 217, 139, 0.55)',
              animation: `float-gentle ${4 + (idx % 4)}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        )
      )}
    </div>
  );
};
