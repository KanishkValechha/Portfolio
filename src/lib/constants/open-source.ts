import type { Fact } from '#/types'

/**
 * The pull requests at the top of the open source page, in this order. The
 * repository and whether it's merged come from GitHub, using the url.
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
    title: 'Say why a git push failed',
    detail: 'Errors now name the pre-push hook',
    url: 'https://github.com/pingdotgg/t3code/pull/56389',
  },
  {
    title: 'Close idle video decoders',
    detail: 'Memory for a ten-part project:',
    figure: '3.75 to 0.40 GB',
    url: 'https://github.com/CapSoftware/Cap/pull/6045',
  },
  {
    title: 'Prepare captions in small pieces',
    detail: 'Memory for an hour of audio:',
    figure: '3.0 GB to 250 MB',
    url: 'https://github.com/CapSoftware/Cap/pull/5786',
  },
  {
    title: 'Stop redrawing idle windows',
    detail: 'Wakes per second:',
    figure: '124 to under 1',
    url: 'https://github.com/CapSoftware/Cap/pull/6220',
  },
]
