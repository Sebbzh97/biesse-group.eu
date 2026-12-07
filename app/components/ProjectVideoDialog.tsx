'use client';

import { useEffect, useId, useRef, useState } from 'react';

type ProjectVideoDialogProps = {
  projectName: string;
  videoIds: readonly string[];
  title: string;
  closeLabel: string;
  videoLabel: (index: number) => string;
  onClose: () => void;
};

export function ProjectVideoDialog({
  projectName,
  videoIds,
  title,
  closeLabel,
  videoLabel,
  onClose,
}: ProjectVideoDialogProps) {
  const headingId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const activeVideoId = videoIds[activeVideoIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="project-video-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="project-video-dialog">
        <div className="project-video-header">
          <div>
            <span>{projectName}</span>
            <h2 id={headingId}>{title}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="project-video-close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {videoIds.length > 1 ? (
          <div className="project-video-selector" aria-label={title}>
            {videoIds.map((videoId, index) => (
              <button
                key={videoId}
                type="button"
                aria-pressed={activeVideoIndex === index}
                onClick={() => setActiveVideoIndex(index)}
              >
                {videoLabel(index + 1)}
              </button>
            ))}
          </div>
        ) : null}

        <div className="project-video-frame">
          <iframe
            key={activeVideoId}
            src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${projectName} — ${videoLabel(activeVideoIndex + 1)}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
