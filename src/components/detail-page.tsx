import { Link } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import ContactLinks from '#/components/contact-links'

interface DetailPageProps {
  title: string
  children?: ReactNode
}

export default function DetailPage({ title, children }: DetailPageProps) {
  return (
    <>
      <Link
        to="/"
        className="text-soft hover:text-ink absolute top-[clamp(0.25rem,2vh,1.25rem)] left-[clamp(0.25rem,1.5vw,1.25rem)] flex h-11 items-center gap-1 px-3 transition-colors"
      >
        <ChevronLeft
          size={18}
          strokeWidth={1.5}
          aria-hidden
          className="-ml-1.5"
        />
        Back
      </Link>
      <main className="flex-1 px-4 pt-(--detail-top) md:px-5">
        <h1
          tabIndex={-1}
          className="text-page-title text-center leading-[1.1] font-semibold tracking-[-0.035em]"
        >
          {title}
        </h1>
        {children}
      </main>
      <div className="max-md:hidden">
        <ContactLinks />
      </div>
    </>
  )
}
