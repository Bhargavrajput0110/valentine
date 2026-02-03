import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const CelebrationScene: React.FC = () => {
  const confettiRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Character jump animation
    if (characterRef.current) {
      gsap.timeline()
        .to(characterRef.current, {
          y: -50,
          duration: 0.4,
          ease: 'power2.out',
        })
        .to(
          characterRef.current,
          {
            y: 0,
            duration: 0.4,
            ease: 'bounce.out',
          },
          '<'
        )
        .repeat(-1)
        .delay(0.3);
    }

    // Create confetti particles
    if (confettiRef.current) {
      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '❤️';
        confetti.className = 'absolute text-2xl opacity-0';
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        confettiRef.current.appendChild(confetti);

        const angle = (Math.PI * 2 * i) / 50;
        const velocity = 300 + Math.random() * 200;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 100;

        gsap.to(confetti, {
          x: tx,
          y: ty,
          opacity: 1,
          duration: 0.5,
          delay: Math.random() * 0.1,
        });

        gsap.to(confetti, {
          y: ty + 200,
          opacity: 0,
          duration: 2,
          delay: 0.5,
          ease: 'power1.in',
        });

        gsap.to(confetti, {
          rotation: Math.random() * 360,
          duration: 2,
          delay: 0.5,
        });
      }
    }
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Confetti Container */}
      <div ref={confettiRef} className="absolute inset-0 pointer-events-none overflow-hidden" />

      {/* Celebration Content */}
      <div className="text-center z-10">
        {/* Happy Character - Butterfly */}
        <div
          ref={characterRef}
          className="text-9xl mb-8"
          style={{
            textShadow: '0 0 30px rgba(255, 182, 193, 0.8)',
          }}
        >
          🦋
        </div>

        {/* Celebration Text */}
        <h1 className="text-5xl font-bold text-pink-600 mb-4">
          Yay! Best Decision Ever! 💕
        </h1>

        {/* Decorative Emojis */}
        <div className="text-4xl space-x-4 flex justify-center">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>
            💖
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>
            ✨
          </span>
          <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>
            🎉
          </span>
        </div>

        {/* Celebratory Message */}
        <p className="text-lg text-pink-500 mt-8 font-semibold">
          You're going to have an amazing Valentine's Day! 🌹
        </p>
      </div>
    </div>
  );
};
