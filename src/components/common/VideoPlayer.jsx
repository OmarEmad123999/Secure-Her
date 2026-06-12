import React, { useState } from 'react';

export default function VideoPlayer({ videoId, title, className = '', autoPlay = false }) {
  const [playing, setPlaying] = useState(false);
  const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  if (autoPlay) {
    return (
      <div className={`rounded-[1.25rem] overflow-hidden shadow-md relative ${className}`}>
        <div className="w-full aspect-video bg-black">
          <iframe
            key={videoId}
            title={title}
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-[1.25rem] overflow-hidden shadow-md relative ${className}`}>
      {!playing && (
        <div className="relative">
          <img src={thumbnail} alt={title} className="w-full h-auto block" />
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-white/90 text-primary grid place-items-center transform transition-transform hover:scale-105"
            aria-label="Play video"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
            </svg>
          </button>
        </div>
      )}

      {playing && (
        <div className="w-full aspect-video bg-black">
          <iframe
            key={videoId}
            title={title}
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}
