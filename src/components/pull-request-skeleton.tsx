import { useEffect, useRef } from 'react'

const titleWidths = ['w-3/5', 'w-1/2', 'w-2/3']

/** Stands in for the next pull requests, and asks for them when it's near. */
export default function PullRequestSkeleton({
  onReach,
}: {
  onReach: () => void
}) {
  const skeleton = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!skeleton.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        onReach()
      },
      { rootMargin: '200px' },
    )
    observer.observe(skeleton.current)

    return () => observer.disconnect()
    // The list gives each page its own skeleton, so one request is enough.
  }, [])

  return (
    <div
      ref={skeleton}
      role="status"
      className="col-span-full grid animate-pulse grid-cols-subgrid"
    >
      <span className="sr-only">Loading more pull requests</span>
      {titleWidths.map((width) => (
        <div
          key={width}
          className="col-span-full grid h-10 grid-cols-subgrid items-center"
        >
          <span className="bg-line/50 h-3 w-11 rounded" />
          <span className={`bg-line/50 h-3 rounded ${width}`} />
        </div>
      ))}
    </div>
  )
}
