import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import ExpandIcon from '#/components/expand-icon'
import ExternalLink from '#/components/external-link'
import type { Internship } from '#/types'

const rowClass =
  'group ease-smooth flex min-h-11 flex-wrap items-baseline justify-between gap-x-4 py-(--row-padding) transition-[padding] duration-300 md:grid md:min-h-0 md:grid-cols-[17rem_17rem] md:gap-x-8'

const nameClass =
  'text-[1.125rem] tracking-[-0.012em] md:text-right md:text-[1.25rem]'

const detailClass =
  'group-hover:text-ink flex items-center gap-2 transition-colors'

interface LinkRowProps {
  to: LinkProps['to']
  name: string
  headingLevel: 'h2' | 'h3'
  isCurrentJob?: boolean
  preload?: LinkProps['preload']
  children: ReactNode
}

export function LinkRow({
  to,
  name,
  headingLevel: Heading,
  isCurrentJob,
  preload,
  children,
}: LinkRowProps) {
  return (
    <Link to={to} preload={preload} className={rowClass}>
      <Heading
        className={`${nameClass} ${isCurrentJob ? 'font-semibold' : 'font-medium'}`}
      >
        {name}
      </Heading>
      <span
        className={`${detailClass} ${isCurrentJob ? 'text-ink' : 'text-soft'}`}
      >
        {children}
        <ChevronRight
          size={16}
          strokeWidth={1.5}
          aria-hidden
          className="text-faint group-hover:text-ink -mx-1 transition-colors"
        />
      </span>
    </Link>
  )
}

export function InternshipRow({ internship }: { internship: Internship }) {
  const { company, role, shortRole, period, summary, link } = internship

  return (
    <details name="internships">
      <summary className={rowClass}>
        <h3 className={`${nameClass} font-medium`}>{company}</h3>
        <span className={`${detailClass} text-soft`}>
          <span className="max-md:hidden">{role}</span>
          <span className="md:hidden">{shortRole}</span>
          <ExpandIcon />
        </span>
      </summary>
      <div className="text-soft max-w-96 overflow-hidden text-pretty md:-mr-20 md:ml-76 md:max-w-none">
        <p>{summary}</p>
        <p className="mt-1.5 pb-3">
          {period},{' '}
          <ExternalLink href={link.url} className="text-link inline-block py-1">
            {link.label}
          </ExternalLink>
        </p>
      </div>
    </details>
  )
}
