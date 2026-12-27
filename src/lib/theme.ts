/** Runs before the first paint, so that a saved theme never flashes the other one. */
export const applySavedTheme = `try {
  const theme = localStorage.getItem('theme')
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme
} catch {}`

function getTheme() {
  const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
  return document.documentElement.dataset.theme ?? systemTheme
}

export function toggleTheme() {
  const theme = getTheme() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}
