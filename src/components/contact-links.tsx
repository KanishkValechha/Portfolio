import ExternalLink from '#/components/external-link'
import { contactLinks } from '#/lib/constants'

export default function ContactLinks() {
  return (
    <footer className="ease-smooth flex flex-wrap justify-center px-4 pb-(--page-bottom) transition-[padding] duration-300">
      {contactLinks.map(({ label, url }) => (
        <ExternalLink
          key={label}
          href={url}
          className="text-soft hover:text-ink grid min-h-11 min-w-11 place-items-center px-3.5 transition-colors"
        >
          {label}
        </ExternalLink>
      ))}
    </footer>
  )
}
