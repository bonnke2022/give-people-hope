export const site = {
  name: 'Give People Hope',
  tagline: 'Fundraising that shows where the money goes.',
  description:
    'Verified fundraising pages for real causes. Donations are processed by the cause’s own payment provider and settle directly into the cause’s account.',
  // TODO: replace with real mailboxes before launch. These are the only places they are set.
  safetyEmail: 'safety@givepeoplehope.org',
  applyEmail: 'apply@givepeoplehope.org',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3001',
} as const
