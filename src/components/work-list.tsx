import type { Work } from '#/types'

export default function WorkList({ work }: { work: Work[] }) {
  return (
    <section className="mt-(--work-top)">
      <h2 className="text-label text-soft mb-3">What I've built</h2>
      <ul className="grid gap-y-(--work-gap)">
        {work.map(({ title, tools, detail, figure }) => (
          <li key={title}>
            <div className="flex items-baseline justify-between gap-x-4">
              <h3 className="text-[1.0625rem] font-medium tracking-[-0.012em] md:text-[1.1875rem]">
                {title}
              </h3>
              <p className="text-soft text-right text-[0.9375rem]">
                <span className="sr-only">Built with </span>
                {tools}
              </p>
            </div>
            <p className="text-soft text-[0.9375rem] text-pretty md:text-[length:inherit]">
              {detail}
              {figure && (
                <>
                  {' '}
                  <b className="text-ink font-medium whitespace-nowrap">
                    {figure}
                  </b>
                </>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
