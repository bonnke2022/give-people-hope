import { NextResponse } from 'next/server'
import { getSupabaseAdmin, getSupabaseServer } from '@/lib/supabase/server'
import {
  initialDraft,
  type ApplicationDraft,
} from '@/components/apply/types'
import { validateAll } from '@/components/apply/validation'

type Mode = 'draft' | 'submit'

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function bool(value: unknown) {
  return value === true
}

function cleanDraft(body: Record<string, unknown>): ApplicationDraft {
  const draft = { ...initialDraft }
  for (const key of Object.keys(draft) as Array<keyof ApplicationDraft>) {
    const value = body[key]
    if (typeof draft[key] === 'boolean') {
      ;(draft[key] as boolean) = bool(value)
    } else {
      ;(draft[key] as string) = text(value, key === 'fullStory' || key === 'proofLinks' || key === 'imageNotes' || key === 'payoutNotes' ? 8000 : 500)
    }
  }
  draft.targetCurrency = draft.targetCurrency.toUpperCase().slice(0, 3) || 'USD'
  draft.payoutCurrency = draft.payoutCurrency.toUpperCase().slice(0, 3) || 'USD'
  // Honeypot (field name "website"); also accept legacy "company".
  draft.website = text(body.website ?? body.company, 40)
  return draft
}

function toDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : value
}

export async function GET() {
  const auth = await getSupabaseServer()
  if (!auth) {
    return NextResponse.json({ error: 'Sign-in is not connected yet.' }, { status: 503 })
  }
  const {
    data: { user },
  } = await auth.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Sign in to continue.' }, { status: 401 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json({ error: 'Applications are not connected yet.' }, { status: 503 })
  }

  const { data } = await supabase
    .from('applications')
    .select('id, status, draft_data, cause_title, full_name, email')
    .eq('user_id', user.id)
    .eq('status', 'draft')
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return NextResponse.json({
    draft: data?.draft_data && typeof data.draft_data === 'object' ? data.draft_data : null,
    id: data?.id ?? null,
    status: data?.status ?? null,
  })
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const mode: Mode = body.mode === 'submit' ? 'submit' : 'draft'
  const draft = cleanDraft(body)

  // Honeypot: bots often fill hidden fields. For authenticated real users we ignore it
  // (autofill/password managers can false-positive) so we never silently lose a real draft.
  const honeypot = text(body.website ?? body.company, 40)

  if (mode === 'submit') {
    const invalid = validateAll(draft)
    if (invalid) {
      return NextResponse.json(
        {
          error: 'Please check the highlighted stage before submitting.',
          stage: invalid.stage,
          errors: invalid.errors,
        },
        { status: 400 },
      )
    }
  }

  const auth = await getSupabaseServer()
  if (!auth) {
    return NextResponse.json({ error: 'Sign-in is not connected yet.' }, { status: 503 })
  }
  const {
    data: { user },
  } = await auth.auth.getUser()
  if (!user) {
    if (honeypot) return NextResponse.json({ ok: true })
    return NextResponse.json(
      { error: mode === 'submit' ? 'Sign in to send an application.' : 'Sign in to save a draft.' },
      { status: 401 },
    )
  }

  if (honeypot) {
    console.warn('[applications] honeypot filled for authenticated user; ignoring to avoid data loss')
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json(
      { error: 'Applications are not connected yet. Please email us for now.' },
      { status: 503 },
    )
  }

  const proofLinks = draft.proofLinks
    .split('\n')
    .map((line) => line.trim().slice(0, 500))
    .filter(Boolean)
    .slice(0, 10)

  const amount = Number(draft.targetAmount)
  // Legacy v1 columns are NOT NULL in the original schema. Drafts may be partial,
  // so store empty strings (not null) for those columns; draft_data holds the real state.
  const row = {
    user_id: user.id,
    status: mode === 'submit' ? 'submitted' : 'draft',
    form_version: 'v2',
    draft_data: draft,
    organiser_type: draft.organiserType || null,
    full_name: draft.fullName || (mode === 'draft' ? '' : null),
    display_name: draft.fullName || null,
    email: draft.email || user.email || (mode === 'draft' ? '' : null),
    phone: draft.phone || null,
    city: draft.city || null,
    country: draft.country || (mode === 'draft' ? '' : null),
    relationship_to_beneficiary: draft.relationship || null,
    organisation:
      draft.organiserType === 'organisation'
        ? draft.payoutRecipientName || draft.fullName || null
        : null,
    category: draft.category || null,
    cause_title: draft.causeTitle || (mode === 'draft' ? '' : null),
    cause_summary: draft.causeSummary || (mode === 'draft' ? '' : null),
    full_story: draft.fullStory || null,
    budget_breakdown: draft.budgetBreakdown || null,
    target_amount_usd:
      draft.targetCurrency === 'USD' && Number.isFinite(amount) && amount >= 1
        ? Math.round(amount)
        : null,
    target_currency: draft.targetCurrency,
    deadline: toDate(draft.deadline),
    urgency_notes: draft.urgencyNotes || null,
    cause_location: draft.causeLocation || null,
    proof_summary: draft.proofSummary || null,
    proof_links: proofLinks,
    website_or_social: proofLinks[0] || null,
    beneficiary_consent_confirmed: draft.beneficiaryConsent,
    image_rights_confirmed: draft.imageRightsConfirmed,
    photo_consent_confirmed: draft.photoConsentConfirmed,
    no_stock_images_confirmed: draft.noStockImagesConfirmed,
    payout_recipient_name: draft.payoutRecipientName || null,
    payout_owner_type: draft.payoutOwnerType || null,
    payout_country: draft.payoutCountry || null,
    payout_currency: draft.payoutCurrency,
    payout_method_intent: draft.payoutMethodIntent || null,
    payout_notes: draft.payoutNotes || null,
    agreements_confirmed: draft.agreementsConfirmed,
    consent: draft.agreementsConfirmed,
    ...(mode === 'submit'
      ? { submitted_at: new Date().toISOString(), status_changed_at: new Date().toISOString() }
      : {}),
  }

  const { data: existing } = await supabase
    .from('applications')
    .select('id')
    .eq('user_id', user.id)
    .eq('status', 'draft')
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (existing?.id) {
    const { error } = await supabase.from('applications').update(row).eq('id', existing.id)
    if (error) {
      console.error('[applications] update failed', { code: error.code, message: error.message, details: error.details })
      return NextResponse.json({ error: 'Could not save your application. Please try again.' }, { status: 500 })
    }
  } else {
    const { error } = await supabase.from('applications').insert(row)
    if (error) {
      console.error('[applications] insert failed', { code: error.code, message: error.message, details: error.details })
      return NextResponse.json({ error: 'Could not save your application. Please try again.' }, { status: 500 })
    }
  }

  return NextResponse.json({ ok: true })
}
