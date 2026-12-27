import type { Internship, Work } from '#/types'

export const internships: Internship[] = [
  {
    company: 'ASR Aviation',
    role: 'Software development intern',
    shortRole: 'Intern',
    period: 'Feb to Apr 2025',
    summary:
      'We built a booking platform for private jets and helicopters. I also redesigned the whole website and moved it to TypeScript.',
    link: { label: 'asraviation.com', url: 'https://asraviation.com/' },
  },
  {
    company: 'Software Development Centre',
    role: 'Software development intern',
    shortRole: 'Intern',
    period: 'Jan to Feb 2025',
    summary:
      "I worked on the Wall of Fame for Manipal University Jaipur. Students send in an achievement, and it goes up once it's approved.",
    link: {
      label: 'Wall of Fame',
      url: 'https://wall-of-fame-rho.vercel.app/',
    },
  },
]

export const referRushWork: Work[] = [
  {
    title: 'Payout engine',
    tools: 'Razorpay, Firestore',
    detail:
      'Built the system that pays people for the sales they refer: brand wallets, claims, tax, and transfers to UPI or bank',
  },
  {
    title: 'Affiliate portal',
    tools: 'Next.js, React',
    detail:
      'Built the first version, from signup to earnings, and later cash-outs',
  },
  {
    title: 'Brand dashboard',
    tools: 'Next.js, Tailwind',
    detail: 'Redesigned every screen with our CEO',
  },
  {
    title: 'Automatic retries',
    tools: 'Pub/Sub, Firebase',
    detail:
      'Our main order function retries one-off errors itself, no engineer needed',
  },
  {
    title: 'CI and tests',
    tools: 'GitHub Actions, Vitest',
    detail: '3x the tests in',
    figure: '40 seconds, down from 3 minutes',
  },
  {
    title: 'Backend memory',
    tools: 'Node.js, Google Cloud',
    detail: 'Per cloud function, in tests:',
    figure: '225 to 106 MB',
  },
]

export const otherReferRushWork: Work[] = [
  { title: 'TDS, GST and Form 16A', tools: 'Firebase' },
  { title: 'Live data migrations', tools: 'Firestore' },
  { title: 'Daily order and payout audits', tools: 'Shopify API' },
  { title: 'Customer and affiliate search', tools: 'Typesense' },
  { title: 'WhatsApp order updates', tools: 'WhatsApp API' },
  { title: 'Portal login: 2.8 to 0.6 s in tests', tools: 'Next.js' },
]
