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
    title: 'Payouts and wallets',
    tools: 'Razorpay, Node.js',
    detail: 'To UPI and bank accounts, with TDS and GST',
  },
  {
    title: 'CI and tests',
    tools: 'GitHub Actions, Vitest',
    detail: '3x the tests in',
    figure: '40 seconds, down from 3 minutes',
  },
  {
    title: 'Portal and dashboard',
    tools: 'Next.js, React',
    detail: 'Dashboard load in tests:',
    figure: '1.6 to 0.8 seconds',
  },
  {
    title: 'Order tracking',
    tools: 'Shopify, Firebase',
    detail: 'An order that fails partway resumes by itself',
  },
  {
    title: 'Messaging',
    tools: 'WhatsApp, Instagram',
    detail: 'Order updates, and DMs to people who comment',
  },
]
