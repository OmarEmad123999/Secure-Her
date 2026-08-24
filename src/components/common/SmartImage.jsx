import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';

function buildFallback(title = 'Visual') {
  const normalized = String(title).toLowerCase();

  if (normalized.includes('scam') || normalized.includes('phishing')) {
    return 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80';
  }
  if (normalized.includes('privacy') || normalized.includes('data')) {
    return 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';
  }
  if (normalized.includes('password') || normalized.includes('account')) {
    return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80';
  }
  if (normalized.includes('cyberbullying') || normalized.includes('harassment')) {
    return 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';
  }
  if (normalized.includes('social media')) {
    return 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=80';
  }
  if (normalized.includes('digital safety') || normalized.includes('online safety')) {
    return 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80';
  }

  return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80';
}

export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackClassName = '',
}) {
  const resolvedFallback = useMemo(() => fallbackSrc || buildFallback(alt), [fallbackSrc, alt]);
  const [currentSrc, setCurrentSrc] = useState(src || resolvedFallback);
  const [failedOnce, setFailedOnce] = useState(false);

  return (
    <div className={`overflow-hidden ${className}`}>
      {currentSrc || resolvedFallback ? (
        <img
          src={currentSrc || resolvedFallback}
          alt={alt}
          loading={loading}
          className={`h-full w-full object-cover ${imgClassName}`}
          onError={() => {
            if (!failedOnce) {
              setCurrentSrc(resolvedFallback);
              setFailedOnce(true);
              return;
            }

            setCurrentSrc('');
          }}
        />
      ) : (
        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-primary via-secondary to-accent text-white ${fallbackClassName}`}>
          <span className="px-4 text-center text-sm font-semibold">{alt}</span>
        </div>
      )}
    </div>
  );
}

SmartImage.propTypes = {
  src: PropTypes.string,
  fallbackSrc: PropTypes.string,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  imgClassName: PropTypes.string,
  loading: PropTypes.oneOf(['eager', 'lazy']),
  fallbackClassName: PropTypes.string,
};

export default SmartImage;
