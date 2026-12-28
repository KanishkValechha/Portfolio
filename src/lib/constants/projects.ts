import clippondImage from '#/assets/projects/clippond.webp'
import goingOnceImage from '#/assets/projects/going-once.webp'
import goingOnceVideo from '#/assets/projects/going-once.mp4'
import healthDomeImage from '#/assets/projects/health-dome.webp'
import leetWithGitImage from '#/assets/projects/leetwithgit.webp'
import leetWithGitVideo from '#/assets/projects/leetwithgit.mp4'
import orbitImage from '#/assets/projects/orbit.webp'
import orbitVideo from '#/assets/projects/orbit.mp4'
import paeImage from '#/assets/projects/pae.webp'
import paeVideo from '#/assets/projects/pae.mp4'
import stockTrailImage from '#/assets/projects/stocktrail.webp'
import stockTrailVideo from '#/assets/projects/stocktrail.mp4'
import talqImage from '#/assets/projects/talq.webp'
import talqVideo from '#/assets/projects/talq.mp4'
import type { Project } from '#/types'

export const projects: Project[] = [
  {
    id: 'going-once',
    name: 'Going Once',
    summary:
      'Runs a sports tournament, from the live player auction to the final score.',
    tools: 'TypeScript, Next.js, Convex, WorkOS, Three.js',
    image: goingOnceImage,
    video: goingOnceVideo,
    mediaDescription:
      'The Going Once site: teams bid for players, then matches are scored live',
    links: [
      { label: 'Open it', url: 'https://going-once-one.vercel.app' },
      { label: 'Code', url: 'https://github.com/KanishkValechha/Going-once' },
    ],
  },
  {
    id: 'clippond',
    name: 'Clippond',
    summary:
      'Copy on one device, paste on another. Works on Mac and Android, with Linux on the way.',
    tools: 'Rust, GPUI, Kotlin, Jetpack Compose',
    image: clippondImage,
    mediaDescription:
      'Clippond on a Mac, listing three paired devices, next to Clippond on an Android phone',
    links: [
      { label: 'Code', url: 'https://github.com/KanishkValechha/clippond' },
    ],
  },
  {
    id: 'pae',
    name: 'PAE',
    summary:
      'Upload a photo and it picks clothes that suit your skin tone, from 2,335 products I scraped and analysed from scratch.',
    tools: 'Python, OpenCV, MediaPipe, FastAPI, React',
    image: paeImage,
    video: paeVideo,
    mediaDescription:
      'PAE: a photo is uploaded, the skin tone is measured and matching clothes are listed',
    links: [
      {
        label: 'Code',
        url: 'https://github.com/KanishkValechha/Personalised-Attire-Recommendation-System',
      },
    ],
  },
  {
    id: 'leetwithgit',
    name: 'LeetWithGit',
    summary:
      'A browser extension that saves every accepted LeetCode solution to GitHub.',
    tools: 'TypeScript, WXT, GitHub API',
    image: leetWithGitImage,
    video: leetWithGitVideo,
    mediaDescription:
      'LeetWithGit: an accepted solution uploads and shows as saved',
    links: [
      { label: 'Code', url: 'https://github.com/KanishkValechha/LeetWithGit' },
    ],
  },
  {
    id: 'stocktrail',
    name: 'StockTrail',
    summary:
      'Log stock in and out from your phone, and always know what is left in the warehouse.',
    tools: 'TypeScript, React, TanStack Start, Convex',
    image: stockTrailImage,
    video: stockTrailVideo,
    mediaDescription:
      'StockTrail: 40 packs of glasses go out, and the entry appears in the history',
    links: [{ label: 'Open it', url: 'https://stocktrail.kanishk.sh' }],
  },
  {
    id: 'orbit',
    name: 'Orbit',
    summary:
      'Write JavaScript or TypeScript in the browser, run it and see the result beside it.',
    tools: 'TypeScript, React, TanStack Start, Monaco',
    image: orbitImage,
    video: orbitVideo,
    mediaDescription:
      'Orbit: changing a number in the code adds planets to the live preview',
    links: [{ label: 'Code', url: 'https://github.com/KanishkValechha/Orbit' }],
  },
  {
    id: 'talq',
    name: 'Talq',
    summary:
      'An open source Slack alternative, with live channels, direct messages and search.',
    tools: 'TypeScript, React, Convex, Zustand',
    image: talqImage,
    video: talqVideo,
    mediaDescription: 'Talq: messages arriving live in a team channel',
    links: [
      { label: 'Open it', url: 'https://talq-sand.vercel.app' },
      { label: 'Code', url: 'https://github.com/KanishkValechha/talq' },
    ],
  },
  {
    id: 'health-dome',
    name: 'Health Dome',
    summary:
      'Hospital appointments, beds and stock. A team project for Smart India Hackathon.',
    // Only the parts I built. A teammate wrote the Flask and MySQL backend.
    tools: 'React, FastAPI, Ollama',
    image: healthDomeImage,
    mediaDescription:
      'Health Dome home screen with appointments, patients, beds and stock',
    links: [
      { label: 'Watch the demo', url: 'https://youtu.be/gC629wksFf8' },
      { label: 'Code', url: 'https://github.com/KanishkValechha/Health_Dome' },
    ],
  },
]
