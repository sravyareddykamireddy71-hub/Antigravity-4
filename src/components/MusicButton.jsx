import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MusicNoteIcon } from './Icons';
import { getAssetUrl } from '../utils/assets';

/**
 * Hook for playing romantic background music.
 * - Manages persistent HTML5 Audio instance for aud.mp3
 * - Supports seamless looping & instant user gesture playback
 * - Graceful fallback to synthesized piano chords if MP3 cannot be decoded
 */
export const useRomanticAudio = (audioConfig) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioObjRef = useRef(null);
  const audioContextRef = useRef(null);
  const synthIntervalRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Keep isPlayingRef in sync
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Web Audio Romantic Piano Synthesizer Fallback
  const stopSynthesizer = useCallback(() => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  }, []);

  const playSynthesizer = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const chords = [
        [261.63, 329.63, 392.0, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 261.63, 293.66, 392.00], // Gsus4
      ];

      let chordIdx = 0;

      const triggerChord = () => {
        if (!isPlayingRef.current || !audioContextRef.current) return;
        const currentChord = chords[chordIdx % chords.length];
        chordIdx++;

        currentChord.forEach((freq, noteIdx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = noteIdx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          const startTime = ctx.currentTime + noteIdx * 0.18;
          const duration = 2.4;

          gain.gain.setValueAtTime(0.0001, startTime);
          gain.gain.exponentialRampToValueAtTime(0.035, startTime + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(startTime);
          osc.stop(startTime + duration);
        });
      };

      stopSynthesizer();
      triggerChord();
      synthIntervalRef.current = setInterval(triggerChord, 2200);
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }, [stopSynthesizer]);

  // Initialize and maintain HTML5 Audio object
  useEffect(() => {
    if (audioConfig?.externalAudioUrl) {
      const src = getAssetUrl(audioConfig.externalAudioUrl);
      const audio = new Audio();
      audio.src = src;
      audio.loop = true;
      audio.preload = 'auto';
      audio.crossOrigin = 'anonymous';

      audio.addEventListener('error', (e) => {
        console.warn('HTML5 Audio loading warning for:', src, e);
      });

      audioObjRef.current = audio;

      return () => {
        audio.pause();
        audio.src = '';
        audioObjRef.current = null;
        stopSynthesizer();
      };
    }
  }, [audioConfig?.externalAudioUrl, stopSynthesizer]);

  // Primary toggle handler called directly on user click
  const toggleMusic = useCallback(() => {
    const nextState = !isPlayingRef.current;
    setIsPlaying(nextState);
    isPlayingRef.current = nextState;

    if (nextState) {
      // Start Playing
      const audio = audioObjRef.current;
      if (audio && audioConfig?.externalAudioUrl) {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('HTML5 play prevented, falling back to Web Audio:', err);
            playSynthesizer();
          });
        }
      } else {
        playSynthesizer();
      }
    } else {
      // Pause Playing
      if (audioObjRef.current) {
        audioObjRef.current.pause();
      }
      stopSynthesizer();
    }
  }, [audioConfig?.externalAudioUrl, playSynthesizer, stopSynthesizer]);

  return {
    isPlaying,
    toggleMusic,
    AudioElement: () => null, // No extra DOM element needed since we use permanent Audio instance
  };
};

/**
 * Standalone Music Button Widget (e.g. For Desktop Floating Utility)
 */
export const MusicButton = ({ isPlaying, onToggle }) => {
  return (
    <div className="music-player-widget">
      <button
        onClick={onToggle}
        className={`music-toggle-btn ${isPlaying ? 'playing' : ''}`}
        aria-label={isPlaying ? "Pause background music" : "Play soft background music"}
        title={isPlaying ? "Pause music" : "Play soft background music"}
      >
        <MusicNoteIcon size={18} className="music-icon" />
        <span className="music-label">
          {isPlaying ? "Music On" : "Music"}
        </span>
        {isPlaying && (
          <div className="music-wave-bars">
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
          </div>
        )}
      </button>
    </div>
  );
};


