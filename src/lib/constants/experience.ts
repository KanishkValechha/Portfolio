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
    tools: 'Razorpay, Node.js, Cloud Tasks',
    detail:
      'I built Razorpay payouts to UPI and bank accounts, the wallets brands pay from, the TDS deductions and the GST invoices.',
  },
  {
    title: 'CI and tests',
    tools: 'GitHub Actions, Vitest, Blacksmith',
    detail:
      'I set up CI for our backend, dashboard and portal, and wrote the payout tests. The backend now runs three times as many tests, in',
    figure: '40 seconds instead of 3 minutes.',
  },
  {
    title: 'Portal and dashboard',
    tools: 'Next.js, React, TypeScript',
    detail:
      "I built most of the affiliate portal and much of the brand dashboard, then halved the dashboard's first load in tests,",
    figure: 'from 1.6 to 0.8 seconds.',
  },
  {
    title: 'Order tracking',
    tools: 'Shopify, Firebase, Pub/Sub',
    detail:
      'I rebuilt how Shopify sales are credited to referrers. An order that fails partway now resumes where it stopped.',
  },
  {
    title: 'Messaging',
    tools: 'WhatsApp and Instagram APIs',
    detail:
      'I built WhatsApp order updates and automatic Instagram DMs to commenters.',
  },
]
