export type Currency = 'USD' | 'NGN'

export type CampaignCategory =
  | 'Health'
  | 'Education'
  | 'Water'
  | 'Community'
  | 'Emergency'

export type Scene =
  | 'clinic'
  | 'library'
  | 'water'
  | 'school'
  | 'surgery'
  | 'gaza'

/**
 * A real photograph supplied for a cause. We never take an image from a search
 * engine, and we never use a stranger's face to imply they are a beneficiary.
 */
export type Photo = {
  /** Path under /images, e.g. '/images/gindiri-clinic.jpg'. */
  src: string
  /** Describes what is actually in the frame, for screen readers. */
  alt: string
  /** "Photo: Name / Pexels" — always shown, never hidden. */
  credit: string
  /** True when the photo is a stand-in and does not show this cause. */
  illustrative?: boolean
}

export type BreakdownItem = {
  label: string
  amount: number
  note: string
}

export type Update = {
  date: string
  title: string
  body: string
}

export type ImpactOption = {
  amount: number
  label: string
  note: string
}

type CampaignBase = {
  slug: string
  title: string
  kicker: string
  summary: string
  story: string[]
  currency: Currency
  category: CampaignCategory
  location: string
  /** Which illustration to render. Falls back to a category landscape. */
  scene?: Scene
  /** Real photography takes priority over the illustration when present. */
  photo?: Photo
}

export type ManagedCampaign = CampaignBase & {
  kind: 'managed'
  goal: number
  raised: number
  donors: number
  daysLeft: number
  organiser: {
    name: string
    role: string
    note: string
  }
  verifiedOn: string
  breakdown: BreakdownItem[]
  impact: ImpactOption[]
  updates: Update[]
  /** Demo campaigns are clearly labelled in the UI. Never ship fake numbers unlabelled. */
  demo: boolean
}

export type PartnerInfo = {
  name: string
  legalStatus: string
  summary: string
  note: string
  siteUrl: string
  financialsUrl: string
  newsUrl: string
  funding: Array<{ label: string; detail: string }>
  reports: Array<{ date: string; title: string; body: string; url: string }>
  disclaimer: string
}

export type PartnerCampaign = CampaignBase & {
  kind: 'partner'
  partner: PartnerInfo
}

export type Campaign = ManagedCampaign | PartnerCampaign

/**
 * The first real cause.
 *
 * This is a partner showcase: the page tells PCRF's story and sends donors to
 * PCRF's own checkout. We never collect, hold or route the money. No goal,
 * donor count or progress bar is invented.
 */
const partnerGaza: PartnerCampaign = {
  kind: 'partner',
  slug: 'medical-care-for-children-in-gaza',
  title: 'Medical care for children in Gaza',
  kicker: 'Partner appeal · Gaza, Palestine',
  summary:
    'Hospitals are running on empty. The Palestine Children’s Relief Fund is delivering medical aid, food, water and trauma care to children and families in Gaza, and rebuilding the paediatric departments that were destroyed.',
  story: [
    'The Palestine Children’s Relief Fund (PCRF) is a US-registered nonprofit that provides medical and humanitarian relief to children across the Levant, regardless of nationality or religion. It has been doing this work for more than three decades.',
    'Its Gaza Relief and Recovery appeal funds medical aid and treatment, food, water and essential supplies for displaced families. It also supports the rebuilding of healthcare facilities and trauma counselling for children.',
    'PCRF is leading the rebuilding of Gaza’s only paediatric cancer department and its paediatric specialised hospital. In November 2026 it shipped IV fluids into Gaza with the World Health Organization as hospital stocks neared zero, and carried out 13 medical missions across the region.',
    'This page is a partner showcase built by GivePeopleHope. Every gift is made here, tracked against this appeal, and released to PCRF’s work. We take no fee from donations.',
  ],
  currency: 'USD',
  category: 'Emergency',
  location: 'Gaza, Palestine',
  scene: 'gaza',
  photo: {
    src: '/images/rocky-hills.jpg',
    alt: 'Low hills under a wide, pale evening sky',
    credit: 'Photo: StockSnap · CC0',
    illustrative: true,
  },
  partner: {
    name: 'Palestine Children’s Relief Fund',
    legalStatus: 'US 501(c)(3) nonprofit · EIN 93-1057665',
    summary:
      'Medical and humanitarian relief for children across the Levant, regardless of nationality or religion.',
    note: 'PCRF has held a four-star Charity Navigator rating for twelve consecutive years and publishes its annual reports and 990 filings.',
    siteUrl: 'https://www.pcrf.net/',
    financialsUrl: 'https://www.pcrf.net/pcrf-financials',
    newsUrl: 'https://www.pcrf.net/news',
    funding: [
      {
        label: 'Medical aid and treatment',
        detail:
          'Medicines, IV fluids, surgical supplies and care for injured and sick children.',
      },
      {
        label: 'Food, water and essentials',
        detail: 'Emergency supplies for displaced families.',
      },
      {
        label: 'Rebuilding healthcare',
        detail:
          'Repair and restocking of damaged hospitals and paediatric departments.',
      },
      {
        label: 'Trauma and mental health',
        detail: 'Counselling and psychological support for children.',
      },
    ],
    reports: [
      {
        date: 'November 2026',
        title: '13 medical missions, 219 surgeries',
        body: 'PCRF carried out 13 medical missions across the region in November 2026, performing 219 surgeries.',
        url: 'https://www.pcrf.net/news',
      },
      {
        date: 'November 2026',
        title: 'IV fluids reach Gaza',
        body: 'An IV shipment reached Gaza in coordination with the WHO as hospital stocks neared zero.',
        url: 'https://www.pcrf.net/news',
      },
      {
        date: 'November 2026',
        title: 'Winter relief for families',
        body: 'PCRF focused its November relief efforts on helping children stay warm as winter set in across Gaza.',
        url: 'https://www.pcrf.net/news',
      },
    ],
    disclaimer:
      'GivePeopleHope is independent and not affiliated with PCRF. Donations for this appeal are collected in-house on GivePeopleHope and take no platform fee.',
  },
}

/**
 * Demo content only. Real campaigns will come from the database once the
 * application + verification flow exists. The `demo` flag drives the banner
 * and the disabled checkout so nothing here can look like a live appeal.
 */
const managedCampaigns: ManagedCampaign[] = [
  {
    kind: 'managed',
    slug: 'solar-for-the-gindiri-clinic',
    title: 'Solar power for the Gindiri clinic',
    kicker: 'Verified cause · Gindiri, Plateau State',
    summary:
      'The clinic delivers around 40 babies a month on a grid that fails most nights. Twelve panels and a battery bank keep the delivery room lit — and the vaccine fridge cold.',
    story: [
      'Gindiri Community Clinic serves eleven villages on the edge of the Plateau. It has fourteen staff, two delivery rooms, a small laboratory and the only vaccine fridge within forty kilometres.',
      'The grid reaches the clinic for a few hours a day, and less in the dry season. When it drops during a delivery, the midwives work by phone torch and the vaccine fridge starts to warm. Nothing here is theoretical: the staff keep a paper log of every outage.',
      'This campaign funds a 6.6 kW solar array, a lithium battery bank, an inverter, and the wiring needed to run the delivery room, the lab and the fridge through the night. It also pays for two local technicians to be trained and equipped to service the system.',
      'The clinic has already raised the cost of the mounting frame. Every invoice and receipt will be posted in Updates, and the trust publishes its quarterly accounts.',
    ],
    goal: 18000,
    raised: 11340,
    donors: 214,
    daysLeft: 19,
    currency: 'USD',
    category: 'Health',
    location: 'Gindiri, Plateau State, Nigeria',
    scene: 'clinic',
    photo: {
      src: '/images/solar-roof.jpg',
      alt: 'Rows of solar panels on a low building roof',
      credit: 'Photo: StockSnap · CC0',
      illustrative: true,
    },
    organiser: {
      name: 'Gindiri Health Trust',
      role: 'Registered community health organisation',
      note: 'Runs the clinic with fourteen staff and publishes quarterly accounts to its members.',
    },
    verifiedOn: '4 December 2026',
    breakdown: [
      { label: 'Solar array (12 panels)', amount: 7400, note: '6.6 kW, sized for the clinic load' },
      { label: 'Battery bank', amount: 5200, note: 'Lithium, 15 kWh useable' },
      { label: 'Inverter and wiring', amount: 2600, note: 'Including changeover and surge protection' },
      { label: 'Installation and training', amount: 1800, note: 'Two local technicians, tools included' },
      { label: 'Freight and customs', amount: 1000, note: 'Equipment into Plateau State' },
    ],
    impact: [
      {
        amount: 25,
        label: 'One night of light in the delivery room',
        note: 'Keeps the lamps and vaccine fridge running through a night outage.',
      },
      {
        amount: 50,
        label: 'A share of the battery bank',
        note: 'Moves the clinic closer to power that lasts through the night.',
      },
      {
        amount: 100,
        label: 'A day of technician training',
        note: 'Pays for the local team who will keep the system working.',
      },
      {
        amount: 250,
        label: 'A panel on the roof',
        note: 'Part of the 12-panel array that powers the clinic by day.',
      },
    ],
    updates: [
      {
        date: '9 December 2026',
        title: 'Equipment quotes published',
        body: 'Three quotes were received for the panels and batteries. The trust chose the mid-range quote and posted the comparison in the documents section.',
      },
      {
        date: '6 December 2026',
        title: 'Clinic outage log added',
        body: 'The staff shared four months of outage records. The pattern is clear: the fridge loses power most evenings between 7pm and 10pm.',
      },
    ],
    demo: true,
  },
  {
    kind: 'managed',
    slug: 'rebuild-the-adu-memorial-library',
    title: 'Rebuild the Adu Memorial Library',
    kicker: 'Verified cause · Ibadan, Oyo State',
    summary:
      'A fire took the children’s section and the roof. The library is reopening with a new reading room, 2,000 books and a quiet place to study after school.',
    story: [
      'The Adu Memorial Library has served the same neighbourhood for thirty-one years. In August, a fire destroyed the children’s section and part of the roof. No one was hurt, but 4,000 books were lost.',
      'The library has insurance for the shell of the building, not the contents. This campaign pays for the roof repair, shelving, and a starter collection of 2,000 books chosen with local teachers.',
      'The reading room will open six days a week and stay open until 8pm during exam season. It will be free, as it has always been.',
    ],
    goal: 12000,
    raised: 4610,
    donors: 88,
    daysLeft: 31,
    currency: 'USD',
    category: 'Education',
    location: 'Ibadan, Oyo State, Nigeria',
    scene: 'library',
    photo: {
      src: '/images/library.jpg',
      alt: 'A wall of books on wooden shelves',
      credit: 'Photo: StockSnap · CC0',
      illustrative: true,
    },
    organiser: {
      name: 'Adu Memorial Library Committee',
      role: 'Volunteer committee and registered trustee',
      note: 'Six trustees, three of them retired teachers from the neighbourhood.',
    },
    verifiedOn: '2 December 2026',
    breakdown: [
      { label: 'Roof repair', amount: 4600, note: 'Timber, sheets and labour' },
      { label: 'Shelving and furniture', amount: 2900, note: 'Built by a local workshop' },
      { label: 'Books (2,000)', amount: 3400, note: 'Chosen with local teachers' },
      { label: 'Lighting and wiring', amount: 1100, note: 'Including reading lamps' },
    ],
    impact: [
      { amount: 15, label: "A set of children's books", note: 'Puts new stories back on the empty shelves.' },
      { amount: 30, label: 'A reading chair and lamp', note: 'Makes a quiet corner a child can actually use.' },
      { amount: 75, label: 'A shelf of books', note: 'Helps refill the section the fire destroyed.' },
      { amount: 200, label: 'Part of the new roof', note: 'Keeps the reading room dry through the rains.' },
    ],
    updates: [
      {
        date: '8 December 2026',
        title: 'Roof contractor appointed',
        body: 'The committee accepted a quote from a contractor two streets away. Work starts once the first milestone is funded.',
      },
    ],
    demo: true,
  },
  {
    kind: 'managed',
    slug: 'clean-water-for-bokkos-market',
    title: 'Clean water for Bokkos market',
    kicker: 'Verified cause · Bokkos, Plateau State',
    summary:
      'Traders currently buy water by the jerrycan. A borehole and a solar pump give the market a safe, free tap that the community maintains itself.',
    story: [
      'The market at Bokkos hosts around 900 traders on a busy day. The nearest safe water is a 25-minute walk, so most people buy from vendors who fill from an open stream.',
      'This campaign funds a borehole, a solar pump, a 10,000-litre tank and a concrete apron. A market committee will collect a small maintenance levy and publish what it spends.',
      'The drilling has been surveyed and permitted. The contractor has drilled in this area before and provided a yield estimate.',
    ],
    goal: 9500,
    raised: 7320,
    donors: 156,
    daysLeft: 12,
    currency: 'USD',
    category: 'Water',
    location: 'Bokkos, Plateau State, Nigeria',
    scene: 'water',
    photo: {
      src: '/images/water.jpg',
      alt: 'A clear drop of water caught mid-air',
      credit: 'Photo: StockSnap · CC0',
      illustrative: true,
    },
    organiser: {
      name: 'Bokkos Market Traders Association',
      role: 'Registered traders association',
      note: 'Elected committee of nine traders, with a published maintenance fund.',
    },
    verifiedOn: '27 November 2026',
    breakdown: [
      { label: 'Borehole drilling', amount: 4200, note: 'Surveyed site, 90m target' },
      { label: 'Solar pump and panels', amount: 2600, note: 'Daylight pumping, no fuel' },
      { label: 'Tank and concrete apron', amount: 2100, note: '10,000 litres, washable apron' },
      { label: 'Testing and training', amount: 600, note: 'Water quality test and committee training' },
    ],
    impact: [
      { amount: 10, label: 'Safe water for a trader for a week', note: 'Replaces jerrycans filled from an open stream.' },
      { amount: 25, label: 'A month of clean water for a family', note: 'A free, safe tap at the market.' },
      { amount: 75, label: 'A share of the solar pump', note: 'Pumps water in daylight with no fuel cost.' },
      { amount: 200, label: 'Part of the borehole', note: 'Brings the well closer to a reliable yield.' },
    ],
    updates: [
      {
        date: '10 December 2026',
        title: 'Drilling permit issued',
        body: 'The local authority issued the permit this week. Drilling is booked for the first dry week in January.',
      },
    ],
    demo: true,
  },
  {
    kind: 'managed',
    slug: 'a-new-roof-for-st-marys-school',
    title: "A new roof for St Mary's school",
    kicker: 'Verified cause · Enugu, Enugu State',
    summary:
      'Three classrooms close every rainy season because the roof leaks. A replacement roof keeps 140 children in class through the rains.',
    story: [
      "St Mary's Primary has 140 pupils and six classrooms. Three of them flood every rainy season, and the school sends those classes home for weeks at a time.",
      'The roof is original to the building and beyond repair. This campaign replaces it, fixes the gutters, and repaints the three affected classrooms.',
      'The school is mission-owned and audited annually. The parish has committed 20% of the cost from its own funds.',
    ],
    goal: 6000,
    raised: 1120,
    donors: 34,
    daysLeft: 45,
    currency: 'USD',
    category: 'Education',
    location: 'Enugu, Enugu State, Nigeria',
    scene: 'school',
    photo: {
      src: '/images/open-books.jpg',
      alt: 'Open books spread across a desk',
      credit: 'Photo: StockSnap · CC0',
      illustrative: true,
    },
    organiser: {
      name: "St Mary's Parish Education Board",
      role: 'Mission school board',
      note: 'Annually audited, with a 20% contribution committed by the parish.',
    },
    verifiedOn: '1 December 2026',
    breakdown: [
      { label: 'Roof replacement', amount: 3600, note: 'Timber, sheets and labour' },
      { label: 'Gutters and drainage', amount: 900, note: 'To stop the flooding' },
      { label: 'Classroom repainting', amount: 900, note: 'Three rooms, low-VOC paint' },
      { label: 'Scaffolding and safety', amount: 600, note: 'Hire and site protection' },
    ],
    impact: [
      { amount: 15, label: 'A school day kept dry', note: 'Contributes to keeping a classroom open in the rains.' },
      { amount: 35, label: 'Guttering for a classroom', note: 'Moves water away from the walls and desks.' },
      { amount: 75, label: 'Repairs for one classroom', note: 'Part of the work that brings a class back inside.' },
      { amount: 150, label: 'A section of new roofing', note: 'A lasting fix where the old roof has failed.' },
    ],
    updates: [
      {
        date: '3 December 2026',
        title: 'Parish contribution confirmed',
        body: 'The parish council confirmed its 20% contribution in writing. The letter is in the documents section.',
      },
    ],
    demo: true,
  },
  {
    kind: 'managed',
    slug: 'emergency-surgery-for-musa',
    title: 'Emergency surgery for Musa',
    kicker: 'Verified cause · Kano, Kano State',
    summary:
      'A 9-year-old needs a corrective operation within weeks. His family has raised part of the cost; this closes the gap and pays for follow-up care.',
    story: [
      'Musa is nine and has a congenital heart defect that has become urgent. The surgery is available at a teaching hospital in Kano, and the clinical team has confirmed the date.',
      'His family has sold what it can and raised part of the cost. This campaign closes the remaining gap: the operation, five nights in hospital, medicines, and two follow-up visits.',
      'The hospital bills the family directly. Receipts will be posted with the family’s consent, and no clinical details beyond what they approved will be shared.',
    ],
    goal: 4200,
    raised: 3980,
    donors: 121,
    daysLeft: 6,
    currency: 'USD',
    category: 'Emergency',
    location: 'Kano, Kano State, Nigeria',
    scene: 'surgery',
    photo: {
      src: '/images/stethoscope.jpg',
      alt: 'A stethoscope resting on a pale surface',
      credit: 'Photo: StockSnap · CC0',
      illustrative: true,
    },
    organiser: {
      name: 'Musa’s family, with a hospital social worker',
      role: 'Family, supported by the hospital social work office',
      note: 'The social worker confirms the clinical need and the bill; the family approved this page.',
    },
    verifiedOn: '5 December 2026',
    breakdown: [
      { label: 'Operation and theatre', amount: 2600, note: 'Quoted by the teaching hospital' },
      { label: 'Hospital stay (5 nights)', amount: 800, note: 'Ward, nursing and medicines' },
      { label: 'Follow-up visits', amount: 500, note: 'Two appointments and tests' },
      { label: 'Transport and family costs', amount: 300, note: 'Return travel and food' },
    ],
    impact: [
      { amount: 20, label: 'Medicines for a day', note: 'Covers prescribed supplies during recovery.' },
      { amount: 50, label: 'A night in hospital', note: 'Bed, nursing and monitoring after surgery.' },
      { amount: 100, label: 'A follow-up visit', note: 'Gets Musa back to the clinic for review.' },
      { amount: 250, label: 'A share of the operation', note: 'Closes the gap toward the surgery date.' },
    ],
    updates: [
      {
        date: '11 December 2026',
        title: 'Surgery date confirmed',
        body: 'The hospital confirmed the date for later this month. The family has asked that the exact date stay private.',
      },
    ],
    demo: true,
  },
]

export const campaigns: Campaign[] = [partnerGaza, ...managedCampaigns]

export const featured = campaigns[0]

/** Every campaign, featured or not, has one permanent address. */
export function campaignHref(slug: string): string {
  return `/c/${slug}`
}

export const categories: Array<'All' | CampaignCategory> = [
  'All',
  'Health',
  'Education',
  'Water',
  'Community',
  'Emergency',
]

export function getCampaign(slug: string): Campaign | undefined {
  return campaigns.find((campaign) => campaign.slug === slug)
}

