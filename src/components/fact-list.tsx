import type { ReactNode } from 'react'
import ExternalLink from '#/components/external-link'
import type { FactSection } from '#/types'

interface FactListProps {
  sections: FactSection[]
  children?: ReactNode
}

export default function FactList({ sections, children }: FactListProps) {
  return (
    <div className="mt-(--facts-top) text-center md:grid md:grid-cols-[auto_auto] md:justify-center md:gap-x-8 md:gap-y-(--facts-gap) md:text-left">
      {sections.map(({ title, facts }) => (
        <section
          key={title}
          className="not-first:mt-(--facts-section-gap) md:col-span-full md:grid md:grid-cols-subgrid md:gap-y-(--facts-gap)"
        >
          <h2 className="text-label text-soft md:text-right">{title}</h2>
          <dl className="md:col-span-full md:grid md:grid-cols-subgrid md:gap-y-(--facts-gap)">
            {facts.map((fact) => (
              <div
                key={fact.title}
                className="mt-(--facts-gap) md:col-span-full md:mt-0 md:grid md:grid-cols-subgrid md:items-baseline"
              >
                <dt className="text-[1.0625rem] leading-[1.35] font-medium tracking-[-0.012em] md:text-right md:text-[1.25rem] md:leading-[inherit]">
                  {fact.url ? (
                    <ExternalLink href={fact.url} className="text-link">
                      {fact.title}
                    </ExternalLink>
                  ) : (
                    fact.title
                  )}
                </dt>
                <dd className="text-soft text-[0.9375rem] leading-[1.35] text-balance md:text-[length:inherit] md:leading-[inherit]">
                  {fact.detail}
                  {fact.figure && (
                    <b className="text-ink font-medium whitespace-nowrap">
                      {' '}
                      {fact.figure}
                    </b>
                  )}
                  {fact.note && (
                    <span className="block text-[0.9375rem]">{fact.note}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {children}
    </div>
  )
}
