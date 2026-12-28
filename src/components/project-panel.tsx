import { useEffect, useRef, useState } from 'react'
import ExternalLink from '#/components/external-link'
import type { Project } from '#/types'

const mediaClass =
  'ring-ink/12 aspect-16/10 w-full rounded-[10px] bg-[#1b1b1d] object-cover ring-1'

interface ProjectPanelProps {
  project: Project
  isOpen: boolean
}

export default function ProjectPanel({ project, isOpen }: ProjectPanelProps) {
  const { image, video, mediaDescription, summary, tools, links } = project
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (isOpen && !prefersReducedMotion) play(videoRef.current)
    else videoRef.current?.pause()
  }, [isOpen])

  return (
    <div className="relative overflow-hidden p-px">
      {video ? (
        <video
          ref={videoRef}
          src={video}
          poster={image}
          aria-label={mediaDescription}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setIsPlaying(false)}
          className={mediaClass}
        />
      ) : (
        <img
          src={image}
          alt={mediaDescription}
          loading="lazy"
          className={mediaClass}
        />
      )}
      <p className="mt-2.5 md:mt-3.5">{summary}</p>
      <p className="text-soft mt-1 text-[0.9375rem]">
        <span className="sr-only">Built with </span>
        {tools}
      </p>
      <div className="text-soft flex gap-6 pb-3 *:py-1.5 md:pb-0">
        {links.map(({ label, url }) => (
          <ExternalLink key={label} href={url} className="text-link">
            {label}
          </ExternalLink>
        ))}
        {video && (
          <button
            type="button"
            onClick={() =>
              isPlaying ? videoRef.current?.pause() : play(videoRef.current)
            }
            className="hover:text-ink ml-auto transition-colors"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        )}
      </div>
    </div>
  )
}

function play(video: HTMLVideoElement | null) {
  // play() rejects when a pause interrupts it, which is fine here.
  video?.play().catch(() => {})
}
