import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface EnvelopeProps {
  onOpen: () => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ onOpen }) => {
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Floating animation
    if (envelopeRef.current) {
      gsap.to(envelopeRef.current, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }, []);

  const handleClick = () => {
    if (flapRef.current && letterRef.current) {
      gsap.timeline()
        .to(flapRef.current, {
          rotateX: 180,
          duration: 0.6,
          ease: 'back.out',
        }, 0)
        .to(letterRef.current, {
          y: -100,
          opacity: 0,
          duration: 0.6,
        }, 0)
        .then(() => {
          setTimeout(() => onOpen(), 300);
        });
    }
  };

  return (
    <div
      ref={envelopeRef}
      className="cursor-pointer"
      onClick={handleClick}
    >
      {/* Envelope body */}
      <div className="relative w-80 h-56 bg-gradient-to-br from-pink-200 to-pink-300 rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-transform" style={{ perspective: '1000px' }}>
        {/* Envelope flap */}
        <div
          ref={flapRef}
          className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-yellow-300 origin-top z-10"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
          }}
        />

        {/* Letter inside */}
        <div
          ref={letterRef}
          className="absolute inset-8 bg-white rounded-lg shadow-lg flex items-center justify-center"
        >
          <div className="text-center">
            <p className="text-4xl mb-2">💌</p>
            <p className="text-pink-600 font-semibold text-sm">You have a special message...</p>
          </div>
        </div>

        {/* Decorative stamp */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-pink-400 rounded border-2 border-pink-500 flex items-center justify-center text-lg z-20">
          ❤️
        </div>
      </div>

      <p className="text-center mt-6 text-pink-600 font-semibold animate-bounce">
        Click to open
      </p>
    </div>
  );
};
