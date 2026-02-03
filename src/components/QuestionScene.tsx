import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface QuestionSceneProps {
  onYesClick: () => void;
  onNoHover: () => void;
  noButtonRef: React.RefObject<HTMLButtonElement>;
  noButtonPos: { x: number; y: number };
}

export const QuestionScene: React.FC<QuestionSceneProps> = ({
  onYesClick,
  onNoHover,
  noButtonRef,
  noButtonPos,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Butterfly wing flapping and floating animation
    if (containerRef.current) {
      const butterfly = containerRef.current.querySelector('.butterfly');
      if (butterfly) {
        // Wing flap effect (scale in/out for wing motion)
        gsap.timeline({ repeat: -1 })
          .to(butterfly, {
            scaleX: 0.95,
            duration: 0.15,
            ease: 'power1.inOut',
          })
          .to(butterfly, {
            scaleX: 1,
            duration: 0.15,
            ease: 'power1.inOut',
          });

        // Gentle floating motion
        gsap.to(butterfly, {
          y: -15,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center gap-8 px-4"
    >
      {/* Butterfly Character */}
      <div className="butterfly text-8xl" style={{ display: 'inline-block', textShadow: '0 0 20px rgba(255, 182, 193, 0.6)' }}>
        🦋
      </div>

      {/* Question Text */}
      <h1 className="text-4xl font-bold text-pink-600 text-center max-w-md">
        Will you be my Valentine? 💕
      </h1>

      {/* Buttons Container */}
      <div className="flex gap-8 mt-8">
        {/* Yes Button */}
        <button
          onClick={onYesClick}
          className="px-8 py-4 bg-gradient-to-r from-pink-400 to-pink-500 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-transform duration-200 active:scale-95"
        >
          YES! ❤️
        </button>

        {/* No Button - Fleeing */}
        <button
          ref={noButtonRef}
          onMouseEnter={onNoHover}
          onClick={onNoHover}
          className="px-8 py-4 bg-gradient-to-r from-blue-300 to-blue-400 text-white text-lg font-bold rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-transform duration-200"
          style={{
            position: 'relative',
            transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
          }}
        >
          No 😅
        </button>
      </div>

      {/* Fun Text */}
      <p className="text-center text-sm text-pink-500 mt-4 italic">
        The "No" button is camera shy! 👀
      </p>
    </div>
  );
};
