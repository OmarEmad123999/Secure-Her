import React from 'react';
import PropTypes from 'prop-types';
import { ChevronRight } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import SmartImage from '../common/SmartImage';

/**
 * CategoryCard Component
 * Displays course category with icon, name, and description
 */
const CategoryCard = ({
  id,
  icon: Icon,
  image,
  name,
  description,
  courseCount = 0,
  onClick,
  className = '',
}) => {
  return (
    <Card
      onClick={() => onClick && onClick(id)}
      className={`group relative overflow-hidden border-border bg-white ${className}`}
      hoverable
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick && onClick(id);
        }
      }}
    >
      <SmartImage
        src={image}
        fallbackSrc="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
        alt={name}
        loading="lazy"
        className="absolute inset-0"
        imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        fallbackClassName="h-full w-full bg-gradient-to-br from-indigo-900 to-purple-900"
      />

      <div className="absolute inset-0 bg-black/40 backdrop-blur-none transition-colors duration-300 group-hover:bg-black/30" />

      <div className="relative flex min-h-[220px] h-full flex-col justify-between p-6">
        <div className="flex items-center justify-between gap-4">
          <Badge variant="neutral" className="border-0 bg-white/95 text-text-primary shadow-sm backdrop-blur-sm">
            {courseCount} {courseCount === 1 ? 'Course' : 'Courses'}
          </Badge>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-sm">
            <ChevronRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white shadow-sm backdrop-blur-sm">
            {typeof Icon === 'function' ? <Icon size={22} /> : <span className="text-xl">{Icon || '✦'}</span>}
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-white">
            {name}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-white/90">
            {description}
          </p>
        </div>

        <div className="mt-6">
          <span className="inline-flex rounded-full border border-white/10 bg-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            Explore Category
          </span>
        </div>
      </div>
    </Card>
  );
};

CategoryCard.propTypes = {
  id: PropTypes.string.isRequired,
  icon: PropTypes.oneOfType([PropTypes.elementType, PropTypes.string]),
  image: PropTypes.string,
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  courseCount: PropTypes.number,
  onClick: PropTypes.func,
  className: PropTypes.string,
};

export default CategoryCard;
