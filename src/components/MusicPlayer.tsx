import React, { useRef, useState, useEffect } from 'react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
}

interface MusicPlayerProps {
  tracks: Track[];
}

export function MusicPlayer({ tracks }: MusicPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % tracks.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress(duration ? (current / duration) * 100 : 0);
    }
  };

  const onEnded = () => handleNext();

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
      setProgress(value);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  if (!tracks.length) return null;

  return (
    <div className="w-full flex justify-between gap-6 border-b-4 border-[#ff00ff] bg-black p-4 font-pixel relative z-10 shrink-0">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
        loop={false}
      />
      
      {/* Audio Info */}
      <div className="flex flex-col w-1/3 border-r-2 border-[#00ffff] pr-4">
        <div className="text-[#00ffff] text-sm uppercase tracking-widest animate-pulse">
           AUDIO_SYS_OP // ACTIVE
        </div>
        <div className="text-2xl mt-2 text-[#ff00ff] rgb-split truncate glitch-anim">
          {currentTrack.title}
        </div>
        <div className="text-sm text-white/50 truncate">
          PID: {currentTrack.artist}
        </div>
      </div>

      {/* Transport Controls */}
      <div className="flex-1 flex flex-col justify-center px-4">
        <div className="flex items-center gap-2 w-full">
           <span className="text-[#00ffff] text-xs w-8 text-right font-mono">
             {Math.floor(progress).toString().padStart(3, '0')}%
           </span>
           <input
             type="range"
             min="0"
             max="100"
             value={progress}
             onChange={handleSeek}
             className="flex-1 h-3 appearance-none cursor-pointer border-2 border-[#ff00ff] bg-black [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#00ffff] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-black"
             style={{
               background: `linear-gradient(to right, #ff00ff ${progress}%, #000 ${progress}%)`,
             }}
           />
        </div>
        
        <div className="flex items-center justify-center gap-6 mt-3">
          <button onClick={handlePrev} className="text-[#00ffff] hover:text-[#ff00ff] hover:bg-[#00ffff]/20 px-2 py-1 text-sm border border-transparent hover:border-[#ff00ff] transition-none cursor-pointer shake-hover">
            [ &lt;&lt; ]
          </button>
          
          <button onClick={togglePlay} className="text-[#ff00ff] border-2 border-[#ff00ff] bg-black hover:bg-[#ff00ff] hover:text-black px-4 py-1 text-lg font-bold transition-none cursor-pointer shake-hover shadow-[4px_4px_0_#00ffff]">
            {isPlaying ? 'HALT' : 'EXEC'}
          </button>
          
          <button onClick={handleNext} className="text-[#00ffff] hover:text-[#ff00ff] hover:bg-[#00ffff]/20 px-2 py-1 text-sm border border-transparent hover:border-[#ff00ff] transition-none cursor-pointer shake-hover">
            [ &gt;&gt; ]
          </button>

          <button onClick={toggleMute} className="ml-4 text-white/70 hover:text-red-500 text-sm border-b border-dashed border-white/50 hover:border-red-500 cursor-pointer">
            {isMuted ? 'UNMUTE_NODE' : 'MUTE_NODE'}
          </button>
        </div>
      </div>
    </div>
  );
}
