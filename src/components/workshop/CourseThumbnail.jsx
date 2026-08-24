import React from 'react';
import PropTypes from 'prop-types';
import { BookOpen, Lock, Shield, Sparkles, TriangleAlert, Users } from 'lucide-react';
import SmartImage from '../common/SmartImage';

const categoryThemes = {
  'digital-safety': {
    gradient: 'from-primary via-primary-dark to-secondary',
    icon: Shield,
    label: 'Digital Safety',
  },
  'online-privacy': {
    gradient: 'from-sky-500 via-cyan-500 to-blue-600',
    icon: Lock,
    label: 'Online Privacy',
  },
  'social-media-safety': {
    gradient: 'from-pink-500 via-rose-500 to-fuchsia-600',
    icon: Users,
    label: 'Social Media Safety',
  },
  cyberbullying: {
    gradient: 'from-orange-500 via-red-500 to-rose-600',
    icon: TriangleAlert,
    label: 'Cyberbullying',
  },
  'scams-phishing': {
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    icon: TriangleAlert,
    label: 'Scams & Phishing',
  },
  'password-security': {
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    icon: Lock,
    label: 'Password Security',
  },
  'personal-data-protection': {
    gradient: 'from-cyan-500 via-blue-500 to-indigo-600',
    icon: Shield,
    label: 'Data Protection',
  },
  'digital-confidence': {
    gradient: 'from-fuchsia-500 via-pink-500 to-purple-600',
    icon: Sparkles,
    label: 'Digital Confidence',
  },
  default: {
    gradient: 'from-primary via-secondary to-accent',
    icon: BookOpen,
    label: 'Workshop Academy',
  },
};

function isRemoteImage(value) {
  return typeof value === 'string' && /^(https?:)?\/\//.test(value);
}

export function CourseThumbnail({
  src,
  title,
  category,
  categoryLabel,
  className = '',
  imageClassName = '',
  aspectClassName = 'aspect-[16/10]',
  priority = false,
  showOverlayDetails = true,
}) {
  const theme = categoryThemes[category] || categoryThemes.default;
  const Icon = theme.icon;
  const label = categoryLabel || theme.label;

  return (
    <div className={`group relative overflow-hidden bg-surface-secondary ${aspectClassName} ${className}`}>
      {isRemoteImage(src) ? (
        <SmartImage
          src={src}
          alt={title}
          loading={priority ? 'eager' : 'lazy'}
          className="h-full w-full"
          imgClassName={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imageClassName}`}
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`} />
      )}

      <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} ${isRemoteImage(src) ? 'opacity-75 mix-blend-multiply' : 'opacity-100'}`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.26),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.18),transparent_32%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />

      <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/12 text-white shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
        <Icon size={22} />
      </div>

      {showOverlayDetails && (
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-white">
          <div className="inline-flex max-w-full items-center rounded-full border border-white/15 bg-white/12 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">
            {label}
          </div>
          <h3 className="mt-3 line-clamp-2 text-xl md:text-2xl font-semibold leading-tight text-white drop-shadow-sm">
            {title}
          </h3>
        </div>
      )}
    </div>
  );
}

CourseThumbnail.propTypes = {
  src: PropTypes.string,
  title: PropTypes.string.isRequired,
  category: PropTypes.string,
  categoryLabel: PropTypes.string,
  className: PropTypes.string,
  imageClassName: PropTypes.string,
  aspectClassName: PropTypes.string,
  priority: PropTypes.bool,
  showOverlayDetails: PropTypes.bool,
};

export default CourseThumbnail;
