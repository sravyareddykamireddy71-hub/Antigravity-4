import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MusicNoteIcon, VolumeIcon, VolumeMuteIcon, PauseIcon } from './Icons';
import { getAssetUrl } from '../utils/assets';
import defaultAudSrc from '../assets/audio/aud.mp3';

/**
 * Hook for playing romantic background music.
 * - Manages a real DOM <audio> element via <AudioElement /> with multi-source fallback
 * - Pre-loads bundled Webpack asset + public static asset
 * - Handles autoplay permission unlocking on user gesture
 * - Supports rich Web Audio Piano / Music Box synthesizer fallback if MP3 decoding fails
 * - Provides full volume, mute, and playback state controls
 */
export const useRomanticAudio = (audioConfig) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [audioSourceFailed, setAudioSourceFailed] = useState(false);

  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const synthIntervalRef = useRef(null);
  const isPlayingRef = useRef(false);
  const volumeRef = useRef(0.8);
  const isMutedRef = useRef(false);

  // Sync refs
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volumeRef.current;
    }
  }, [isMuted]);

  // Stop Synthesizer
  const stopSynthesizer = useCallback(() => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  }, []);

  // Web Audio Romantic Piano & Music Box Synthesizer Fallback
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

      // Emotional chord progressions: Cmaj9 -> Am9 -> Fmaj7 -> Gsus4
      const chordSequences = [
        [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
        [220.00, 261.63, 329.63, 392.00, 523.25], // Am9
        [174.61, 220.00, 261.63, 329.63, 440.00], // Fmaj7
        [196.00, 261.63, 293.66, 392.00, 493.88], // Gsus4
      ];

      let chordIdx = 0;

      const triggerChord = () => {
        if (!isPlayingRef.current || !audioContextRef.current) return;
        const currentChord = chordSequences[chordIdx % chordSequences.length];
        chordIdx++;

        const currentVol = isMutedRef.current ? 0 : volumeRef.current;
        if (currentVol <= 0) return;

        currentChord.forEach((freq, noteIdx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          // Alternate sine & triangle for acoustic bell-like warmth
          osc.type = noteIdx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Gentle arpeggiation delay
          const startTime = ctx.currentTime + noteIdx * 0.16;
          const duration = 3.2;

          const baseGain = 0.18 * currentVol;
          gain.gain.setValueAtTime(0.0001, startTime);
          gain.gain.exponentialRampToValueAtTime(baseGain, startTime + 0.06);
          gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(startTime);
          osc.stop(startTime + duration);
        });
      };

      stopSynthesizer();
      triggerChord();
      synthIntervalRef.current = setInterval(triggerChord, 2600);
    } catch (e) {
      console.warn('Audio synthesis warning:', e);
    }
  }, [stopSynthesizer]);

  // Audio Playback action
  const playMusic = useCallback(() => {
    setIsPlaying(true);
    isPlayingRef.current = true;

    // 1. Try HTML5 Audio DOM Element first
    const audio = audioRef.current;
    if (audio && !audioSourceFailed) {
      audio.volume = isMutedRef.current ? 0 : volumeRef.current;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            // Native audio is playing smoothly
            stopSynthesizer();
          })
          .catch((err) => {
            console.warn('HTML5 Audio playback note:', err.message);
            // Fallback to Web Audio Synth if HTML5 media was blocked or failed
            playSynthesizer();
          });
      }
    } else {
      // Direct Web Audio Synth
      playSynthesizer();
    }
  }, [audioSourceFailed, playSynthesizer, stopSynthesizer]);

  // Audio Pause action
  const pauseMusic = useCallback(() => {
    setIsPlaying(false);
    isPlayingRef.current = false;

    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynthesizer();
  }, [stopSynthesizer]);

  // Main Toggle
  const toggleMusic = useCallback(() => {
    if (isPlayingRef.current) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [pauseMusic, playMusic]);

  // Volume & Mute Controls
  const setVolume = useCallback((newVol) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolumeState(clamped);
    if (clamped > 0 && isMuted) {
      setIsMuted(false);
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynthesizer();
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try {
          audioContextRef.current.close();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [stopSynthesizer]);

  // Handle native audio errors
  const handleAudioError = useCallback(() => {
    console.warn('HTML5 Audio source encountered an error, switching to acoustic synthesis fallback.');
    setAudioSourceFailed(true);
    if (isPlayingRef.current) {
      playSynthesizer();
    }
  }, [playSynthesizer]);

  // Dedicated DOM Audio Element
  const AudioElement = useCallback(() => {
    const configUrl = audioConfig?.externalAudioUrl ? getAssetUrl(audioConfig.externalAudioUrl) : '';
    const publicUrl = `${process.env.PUBLIC_URL || ''}/aud.mp3`;

    return (
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          // Only sync state if synth is not running
          if (!synthIntervalRef.current) {
            setIsPlaying(false);
          }
        }}
        onError={handleAudioError}
        style={{ display: 'none' }}
      >
        {/* Source 1: Bundled Webpack Asset (Compile-time guarantee) */}
        {defaultAudSrc && <source src={defaultAudSrc} type="audio/mpeg" />}
        {/* Source 2: Dynamic config asset */}
        {configUrl && <source src={configUrl} type="audio/mpeg" />}
        {/* Source 3: Public root asset */}
        <source src={publicUrl} type="audio/mpeg" />
        {/* Source 4: Relative fallback */}
        <source src="./aud.mp3" type="audio/mpeg" />
        <source src="/aud.mp3" type="audio/mpeg" />
      </audio>
    );
  }, [audioConfig?.externalAudioUrl, handleAudioError]);

  return {
    isPlaying,
    toggleMusic,
    playMusic,
    pauseMusic,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    AudioElement,
    audioTitle: audioConfig?.title || "Special Romantic Melody",
  };
};

/**
 * Standalone Luxury Music Floating Player Widget
 */
export const MusicButton = ({
  isPlaying,
  onToggle,
  volume = 0.8,
  onVolumeChange,
  isMuted = false,
  onToggleMute,
  title = "Special Romantic Melody",
}) => {
  const [showControls, setShowControls] = useState(false);

  return (
    <div
      className="music-player-widget"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Floating Volume / Track Popup Pill */}
      {showControls && (
        <div className="music-popup-panel animate-fade-in">
          <div className="music-track-info">
            <span className="music-track-icon">🎵</span>
            <span className="music-track-title">{title}</span>
          </div>
          {onToggleMute && (
            <div className="music-panel-controls">
              <button
                type="button"
                onClick={onToggleMute}
                className="music-panel-btn"
                title={isMuted ? "Unmute" : "Mute"}
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeMuteIcon size={16} /> : <VolumeIcon size={16} />}
              </button>
              {onVolumeChange && (
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="music-volume-slider"
                  aria-label="Music volume"
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* Main Luxury Toggle Button */}
      <button
        onClick={onToggle}
        className={`music-toggle-btn ${isPlaying ? 'playing' : ''}`}
        aria-label={isPlaying ? "Pause background music" : "Play romantic background music"}
        title={isPlaying ? "Click to Pause Music" : "Click to Play Romantic Music"}
      >
        <span className="music-icon-wrapper">
          {isPlaying ? <PauseIcon size={16} /> : <MusicNoteIcon size={18} className="music-icon" />}
        </span>

        <span className="music-label">
          {isPlaying ? "Music Playing" : "Play Music"}
        </span>

        {isPlaying && (
          <div className="music-wave-bars" aria-hidden="true">
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
          </div>
        )}
      </button>
    </div>
  );
};


