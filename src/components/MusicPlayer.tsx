import React, { useState, useEffect, useRef, useCallback } from 'react';

const TRACKS = [
  { id: 1, title: 'AI Genesis', artist: 'AI Composer // SynthGen-X', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Neural Groove', artist: 'Neural Audio // v2.0', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 3, title: 'Deep Learning Dream', artist: 'Sub-Process // Alpha', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3' },
];

function formatTime(seconds: number) {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = useCallback(() => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  }, []);

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch((e) => {
        console.error("Audio playback failed", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [currentTrackIndex, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [handleNext]);

  return (
    <footer className="h-24 bg-[#0a0a0c] border-t border-[#222] flex items-center px-4 md:px-10 gap-4 md:gap-10 shrink-0">
      <div className="hidden md:flex flex-col gap-1 w-64">
        <div className="text-xs font-bold">{currentTrack.title}</div>
        <div className="text-[10px] text-gray-500 uppercase tracking-tighter">{currentTrack.artist}</div>
      </div>

      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button onClick={handlePrev} className="text-gray-500 hover:text-white transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
          </button>
          
          <button 
            onClick={handlePlayPause}
            className="w-12 h-12 rounded-full border border-[#00F3FF] flex items-center justify-center text-[#00F3FF] shadow-[0_0_15px_rgba(0,243,255,0.2)] hover:bg-[#00F3FF]/10 transition-colors"
          >
            {isPlaying ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
          
          <button onClick={handleNext} className="text-gray-500 hover:text-white transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
          </button>
        </div>
        <div className="w-full max-w-xl flex items-center gap-3">
          <span className="text-[9px] text-gray-600 font-mono">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1 bg-[#111] rounded-full relative overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-[#00F3FF] shadow-[0_0_8px_#00F3FF] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-[9px] text-gray-600 font-mono">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="hidden md:flex w-64 items-center justify-end gap-4 text-gray-500">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07"/></svg>
        <div className="w-24 h-1 bg-[#111] rounded-full overflow-hidden">
          <div className="h-full w-[80%] bg-gray-400"></div>
        </div>
      </div>

      <audio ref={audioRef} src={currentTrack.url} />
    </footer>
  );
}
