import { Contrast } from 'lucide-react'
import type { MouseEvent } from 'react'
import { toggleTheme } from '#/lib/theme'

export default function ThemeToggle() {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (!('startViewTransition' in document)) {
      toggleTheme()
      return
    }

    const button = event.currentTarget.getBoundingClientRect()
    const { style } = document.documentElement
    style.setProperty('--spread-x', `${button.x + button.width / 2}px`)
    style.setProperty('--spread-y', `${button.y + button.height / 2}px`)
    // Rejects when a second press cuts the first one short.
    document.startViewTransition(toggleTheme).ready.catch(() => {})
  }

  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      onClick={handleClick}
      className="text-soft hover:text-ink absolute top-[clamp(0.25rem,2vh,1.25rem)] right-[clamp(0.25rem,1.5vw,1.25rem)] grid size-11 place-items-center transition-colors"
    >
      <Contrast size={18} aria-hidden className="[&>path]:fill-current" />
    </button>
  )
}
