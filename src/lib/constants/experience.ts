import type { FactSection, Internship } from '#/types'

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

export const referRushWork: FactSection[] = [
  {
    title: "What I've built",
    facts: [
      {
        title: 'Payouts',
        detail: 'UPI and bank payouts for customer commissions',
      },
      { title: 'Orders', detail: 'Sales tracking that credits the referrer' },
      {
        title: 'Affiliate dashboard',
        detail: 'Where brands invite and reward affiliates',
      },
      {
        title: 'Affiliate portal',
        detail: 'Where affiliates see their sales and cash out',
      },
      {
        title: 'Wallets',
        detail: 'Where brands add money and see where it goes',
      },
      { title: 'Tax', detail: 'TDS deductions, GST invoices and Form 16A' },
      { title: 'Messaging', detail: 'WhatsApp updates and auto Instagram DMs' },
      {
        title: 'Shopify popup',
        detail: "Signup popups that match each brand's store",
      },
      {
        title: 'Testing',
        detail: 'Payout tests that run on every pull request',
      },
    ],
  },
]
