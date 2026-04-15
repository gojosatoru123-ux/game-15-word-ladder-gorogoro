import useSound from 'use-sound';
import { useState, useEffect } from 'react';

export function useGameSounds() {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('wordladder_muted');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('wordladder_muted', String(isMuted));
  }, [isMuted]);

  const soundOptions = {
    soundEnabled: !isMuted,
    volume: 0.5,
  };

  // Success / Valid Move
  const [playSuccess] = useSound('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3', soundOptions);
  
  // Error / Invalid Move
  const [playError] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', soundOptions);
  
  // Win Level
  const [playWin] = useSound('https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3', soundOptions);
  
  // UI Click
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', soundOptions);

  // Level Start / Reset
  const [playReset] = useSound('https://assets.mixkit.co/active_storage/sfx/2567/2567-preview.mp3', soundOptions);

  return {
    playSuccess,
    playError,
    playWin,
    playClick,
    playReset,
    isMuted,
    toggleMute: () => setIsMuted(!isMuted),
  };
}
