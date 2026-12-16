import { NextResponse } from 'next/server'
import { getSupabaseAdmin, getSupabaseServer } from '@/lib/supabase/server'

type Body = {
  fullName?: string
  email?: string
  organisation?: string
  country?: string
  causeTitle?: string
  causeSummary?: string
  targetAmountUsd?: string
  websiteOrSocial?: string
  payoutNotes?: string
  consent?: boolean
  company?: string // honeypot
}

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

export async function POST(request: Request) {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: bots often fill hidden fields. Pretend success.
  if (clean(body.company, 40)) {
    return NextResponse.json({ ok: true })
  }

  const fullName = clean(body.fullName, 120)
  const email = clean(body.email, 200).toLowerCase()
  const organisation = clean(body.organisation, 160)
  const country = clean(body.country, 120)
  const causeTitle = clean(body.causeTitle, 140)
  const causeSummary = clean(body.causeSummary, 3000)
  const targetAmountUsdRaw = clean(body.targetAmountUsd, 20)
  const websiteOrSocial = clean(body.websiteOrSocial, 300)
  const payoutNotes = clean(body.payoutNotes, 1000)
  const consent = body.consent === true

  const errors: Record<string, string> = {}
  if (fullName.length < 2) errors.fullName = 'Enter your full name.'
  if (!isEmail(email)) errors.email = 'Enter a valid email address.'
  if (country.length < 2) errors.country = 'Enter your country.'
  if (causeTitle.length < 4) errors.causeTitle = 'Enter a cause title.'
  if (causeSummary.length < 40) errors.causeSummary = 'Please add a bit more detail (at least 40 characters).'
  if (!consent) errors.consent = 'Please confirm this information is accurate.'

  const targetAmountUsd = targetAmountUsdRaw ? Number(targetAmountUsdRaw) : null
  if (targetAmountUsdRaw && (!Number.isFinite(targetAmountUsd) || (targetAmountUsd as number) < 1)) {
    errors.targetAmountUsd = 'Enter a valid amount.'
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'Please fix the highlighted fields.', errors }, { status: 400 })
  }

  const auth = await getSupabaseServer()
  if (!auth) {
    return NextResponse.json(
      { error: 'Sign-in is not connected yet.' },
      { status: 503 },
    )
  }
  const {
    data: { user },
  } = await auth.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Sign in to send an application.' }, { status: 401 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json(
      { error: 'Applications are not connected yet. Please email us for now.' },
      { status: 503 },
    )
  }

  const { error } = await supabase.from('applications').insert({
    user_id: user.id,
    full_name: fullName,
    email,
    organisation: organisation || null,
    country,
    cause_title: causeTitle,
    cause_summary: causeSummary,
    target_amount_usd: targetAmountUsd ? Math.round(targetAmountUsd) : null,
    website_or_social: websiteOrSocial || null,
    payout_notes: payoutNotes || null,
    consent,
  })

  if (error) {
    return NextResponse.json({ error: 'Could not save your application. Please try again.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
