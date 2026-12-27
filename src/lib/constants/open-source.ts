import type { Fact } from '#/types'

/**
 * The pull requests at the top of the open source page, in this order. Their
 * color, which shows whether they're merged, comes from GitHub.
 */
export const pinnedPullRequests: (Fact & { url: string })[] = [
  {
    title: 'Load only the audio in use',
    detail: 'Memory for two short clips:',
    figure: '1,318 to 11 MiB',
    url: 'https://github.com/CapSoftware/Cap/pull/5770',
  },
  {
    title: 'Keep the screen awake',
    detail: 'No more lock screen in Linux recordings',
    url: 'https://github.com/CapSoftware/Cap/pull/5879',
  },
  {
    title: 'Stop redrawing idle windows',
    detail: 'Wakes per second:',
    figure: '124 to under 1',
    url: 'https://github.com/CapSoftware/Cap/pull/6220',
  },
  {
    title: 'Say why a git push failed',
    detail: 'Errors now name the pre-push hook',
    url: 'https://github.com/pingdotgg/t3code/pull/56389',
  },
  {
    title: 'Report failed video conversions',
    detail: 'With a notification that names the file',
    url: 'https://github.com/omacom/omarchy/pull/24525',
  },
]
