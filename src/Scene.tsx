import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ButterflyEffectScene } from './components/ButterflyEffectScene';
import { Envelope } from './components/Envelope';
import { QuestionScene } from './components/QuestionScene';
import { CelebrationScene } from './components/CelebrationScene';
import './index.css';

type SceneState = 'butterfly-intro' | 'envelope' | 'question' | 'celebration';

const ValentineScene: React.FC = () => {
  const [sceneState, setSceneState] = useState<SceneState>('butterfly-intro');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleButterflyComplete = () => {
    setSceneState('envelope');
  };

  const handleEnvelopeOpen = () => {
    setSceneState('question');
  };

  const handleYesClick = () => {
    setSceneState('celebration');
  };

  const handleNoHover = () => {
    const randomX = (Math.random() - 0.5) * 300;
    const randomY = (Math.random() - 0.5) * 200;
    
    setNoButtonPos({
      x: randomX,
      y: randomY,
    });

    if (noButtonRef.current) {
      gsap.to(noButtonRef.current, {
        x: randomX,
        y: randomY,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center overflow-hidden" style={{
      background: 'linear-gradient(135deg, #ffd1dc 0%, #b3e5fc 100%)',
    }}>
      {sceneState === 'butterfly-intro' && (
        <ButterflyEffectScene onComplete={handleButterflyComplete} />
      )}
      
      {sceneState === 'envelope' && (
        <Envelope onOpen={handleEnvelopeOpen} />
      )}
      
      {sceneState === 'question' && (
        <QuestionScene 
          onYesClick={handleYesClick}
          onNoHover={handleNoHover}
          noButtonRef={noButtonRef as React.RefObject<HTMLButtonElement>}
          noButtonPos={noButtonPos}
        />
      )}
      
      {sceneState === 'celebration' && (
        <CelebrationScene />
      )}
    </div>
  );
};

export default ValentineScene;

