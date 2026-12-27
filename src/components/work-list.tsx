import type { Work } from '#/types'

interface WorkListProps {
  title: string
  work: Work[]
}

/** Work with a detail stands out. The rest are single, lighter rows. */
export default function WorkList({ title, work }: WorkListProps) {
  return (
    <section className="mt-(--work-top)">
      <h2 className="text-label text-soft mb-3 md:mb-2">{title}</h2>
      <ul>
        {work.map((item) => (
          <li
            key={item.title}
            className={
              item.detail ? 'not-first:mt-(--work-gap)' : 'py-2 md:py-1'
            }
          >
            <div className="flex items-baseline justify-between gap-x-4">
              <h3
                className={
                  item.detail
                    ? 'text-[1.0625rem] font-medium tracking-[-0.012em] md:text-[1.1875rem]'
                    : ''
                }
              >
                {item.title}
              </h3>
              <p className="text-soft text-right text-[0.9375rem]">
                <span className="sr-only">Built with </span>
                {item.tools}
              </p>
            </div>
            {item.detail && (
              <p className="text-soft text-[0.9375rem] text-pretty max-md:mt-0.5 md:text-[length:inherit]">
                {item.detail}
                {item.figure && (
                  <>
                    {' '}
                    <b className="text-ink font-medium whitespace-nowrap">
                      {item.figure}
                    </b>
                  </>
                )}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
