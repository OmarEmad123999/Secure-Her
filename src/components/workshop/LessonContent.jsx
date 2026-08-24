import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  BookOpen,
  Download,
  FileText,
  HelpCircle,
  Lightbulb,
  Play,
  Quote,
  Share2,
} from 'lucide-react';
import VideoPlayer from '../common/VideoPlayer';
import { Button } from '../common/Button';

function parseContent(content) {
  if (!content) return [];

  const sections = content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
      if (!lines.length) return null;

      const bulletLike = lines.every((line) => /^([•✓✗*-]|\d+\.)\s+/.test(line));
      if (bulletLike) {
        return {
          type: 'list',
          items: lines.map((line) => line.replace(/^([•✓✗*-]|\d+\.)\s+/, '')),
        };
      }

      if (lines.length === 1) {
        const singleLine = lines[0];
        if (singleLine.endsWith(':') && singleLine.length < 80) {
          return { type: 'heading', text: singleLine.replace(/:$/, '') };
        }
      }

      const [firstLine, ...rest] = lines;
      if (firstLine.endsWith(':') && rest.length > 0) {
        return {
          type: 'group',
          heading: firstLine.replace(/:$/, ''),
          body: rest.join(' '),
        };
      }

      return {
        type: 'paragraph',
        text: lines.join(' '),
      };
    })
    .filter(Boolean);

  return sections;
}

const LessonContent = ({
  lessonId,
  title = '',
  description = '',
  videoId = '',
  videoUrl = '',
  videoThumbnail = '',
  content = '',
  tips = [],
  hasQuiz = false,
  quizTitle = '',
  onQuizStart,
  onDownloadResources,
  onShare,
  className = '',
  resources = [],
}) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const contentSections = useMemo(() => parseContent(content), [content]);

  const handleQuizClick = () => {
    if (onQuizStart) {
      onQuizStart(lessonId);
    }
  };

  return (
    <div className={`space-y-8 ${className}`}>
      {(videoId || videoUrl || videoThumbnail) && (
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-black shadow-xl">
          {videoId ? (
            <VideoPlayer videoId={videoId} title={title} className="w-full" />
          ) : videoUrl ? (
            isVideoPlaying ? (
              <video
                className="aspect-video w-full"
                controls
                autoPlay
                onPlay={() => setIsVideoPlaying(true)}
                /* Do NOT sync onPause back to false — that would destroy the
                 * <video> element the moment the user pauses, losing currentTime
                 * and forcing a restart on the next play. Once the video is
                 * mounted, it stays mounted and native controls handle play/pause. */
              >
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="relative flex aspect-video w-full items-center justify-center bg-slate-900 dark:bg-slate-950">
                {videoThumbnail && (
                  <img
                    src={videoThumbnail}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
                <button
                  onClick={() => setIsVideoPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all hover:bg-black/55 group"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105">
                    <Play size={32} className="ml-1 fill-white" />
                  </div>
                </button>
                <div className="absolute left-5 top-5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  Video Lesson
                </div>
              </div>
            )
          ) : (
            <div className="relative flex aspect-video w-full items-center justify-center bg-slate-900 dark:bg-slate-950">
              {videoThumbnail ? (
                <img
                  src={videoThumbnail}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="text-sm text-white">No video available</div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="space-y-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-slate-100">{title}</h1>
            {description ? (
              <p className="mt-3 text-base md:text-lg leading-relaxed text-text-secondary dark:text-slate-300">{description}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2">
            {resources && resources.length > 0 && (
              <button
                onClick={onDownloadResources}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <Download size={16} />
                Resources
              </button>
            )}
            {onShare && (
              <button
                onClick={onShare}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-secondary px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <Share2 size={16} />
                Share
              </button>
            )}
          </div>
        </div>

        {contentSections.length > 0 && (
          <div className="rounded-[1.75rem] border border-border bg-surface p-5 md:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary">Lesson Overview</p>
                <p className="text-sm text-text-tertiary">Structured for easier reading and faster learning</p>
              </div>
            </div>

            <div className="space-y-5">
              {contentSections.map((section, index) => {
                if (section.type === 'heading') {
                  return (
                    <div key={index} className="rounded-2xl border border-border bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-800/60">
                      <h3 className="text-lg font-semibold text-text-primary dark:text-slate-100">{section.text}</h3>
                    </div>
                  );
                }

                if (section.type === 'group') {
                  return (
                    <div key={index} className="rounded-2xl border border-border bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-800/60">
                      <h3 className="text-base font-semibold text-text-primary dark:text-slate-100">{section.heading}</h3>
                      <p className="mt-2 text-base leading-relaxed text-text-secondary dark:text-slate-300">{section.body}</p>
                    </div>
                  );
                }

                if (section.type === 'list') {
                  return (
                    <div key={index} className="rounded-2xl border border-border bg-white px-5 py-5 dark:border-slate-800 dark:bg-slate-800/60">
                      <div className="flex items-center gap-2 text-sm font-semibold text-text-primary dark:text-slate-100">
                        <FileText size={16} className="text-primary" />
                        Key Concepts
                      </div>
                      <ul className="mt-4 space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3 text-text-secondary">
                            <span className="mt-1.5 h-2 w-2 rounded-full bg-primary" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                return (
                  <p key={index} className="text-base leading-relaxed text-text-secondary">
                    {section.text}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {tips && tips.length > 0 && (
        <div className="rounded-[1.75rem] border border-accent/20 bg-accent/5 p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Lightbulb size={22} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-text-primary">Key Tips</h3>
                <Quote size={16} className="text-accent/80" />
              </div>
              <ul className="mt-4 space-y-3">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 text-text-secondary">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-accent" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {hasQuiz && (
        <div className="rounded-[1.75rem] border border-primary/20 bg-primary/5 p-5 md:p-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <HelpCircle size={22} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {quizTitle || 'Test Your Knowledge'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Complete this quiz to reinforce what you learned in this lesson before moving on.
                </p>
              </div>
            </div>
            <Button size="lg" onClick={handleQuizClick}>
              Start Quiz
            </Button>
          </div>
        </div>
      )}

      {resources && resources.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Resources</h3>
          <div className="space-y-3">
            {resources.map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-border bg-white px-4 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-sm dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-primary/30"
              >
                <span className="pr-4 text-sm font-medium text-text-primary dark:text-slate-100">
                  {resource.title || `Resource ${index + 1}`}
                </span>
                <Download size={18} className="shrink-0 text-primary" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

LessonContent.propTypes = {
  lessonId: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
  videoId: PropTypes.string,
  videoUrl: PropTypes.string,
  videoThumbnail: PropTypes.string,
  content: PropTypes.string,
  tips: PropTypes.arrayOf(PropTypes.string),
  hasQuiz: PropTypes.bool,
  quizTitle: PropTypes.string,
  onQuizStart: PropTypes.func,
  onDownloadResources: PropTypes.func,
  onShare: PropTypes.func,
  className: PropTypes.string,
  resources: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      url: PropTypes.string.isRequired,
    })
  ),
};

export default LessonContent;
