import type { Work } from '#/types'

export default function WorkList({ work }: { work: Work[] }) {
  return (
    <ul className="mt-(--work-top) grid gap-y-(--work-gap)">
      {work.map(({ title, tools, detail, figure }) => (
        <li key={title}>
          <div className="md:flex md:items-baseline md:justify-between md:gap-x-6">
            <h2 className="text-[1.0625rem] font-medium tracking-[-0.012em] md:text-[1.1875rem]">
              {title}
            </h2>
            <p className="text-soft text-[0.875rem] leading-[1.4] md:text-[0.9375rem]">
              <span className="sr-only">Built with </span>
              {tools}
            </p>
          </div>
          <p className="text-soft text-[0.9375rem] leading-[1.4] text-pretty max-md:mt-1 md:text-[length:inherit] md:leading-[inherit]">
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
  )
}
