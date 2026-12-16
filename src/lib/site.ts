export const site = {
  name: 'Give People Hope',
  tagline: 'Fundraising that shows where the money goes.',
  description:
    'Verified fundraising pages for real causes. Donations are collected on GivePeopleHope and tracked to each appeal. No percentage taken from gifts.',
  // TODO: replace with real mailboxes before launch. These are the only places they are set.
  safetyEmail: 'safety@givepeoplehope.org',
  applyEmail: 'apply@givepeoplehope.org',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3001',
} as const
