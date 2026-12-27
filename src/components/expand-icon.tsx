/** A plus that becomes a minus while the button or details around it is open. */
export default function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 9 9"
      stroke="currentColor"
      aria-hidden
      className="text-faint group-hover:text-ink size-[9px] transition-colors"
    >
      <path d="M0 4.5h9" />
      <path
        d="M4.5 0v9"
        className="origin-center transition-transform duration-300 in-open:rotate-90 in-aria-expanded:rotate-90"
      />
    </svg>
  )
}
