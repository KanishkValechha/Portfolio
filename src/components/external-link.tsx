import type { ComponentProps } from 'react'

/** Opens websites in a new tab. A mailto link stays, as it opens an app. */
export default function ExternalLink({ href, ...props }: ComponentProps<'a'>) {
  const newTab = href?.startsWith('http') && {
    target: '_blank',
    rel: 'noopener noreferrer',
  }

  return <a href={href} {...newTab} {...props} />
}
