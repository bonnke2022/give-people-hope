import { NextResponse } from 'next/server'
import { applicationStatuses } from '@/lib/applications/status'
import { isAdminEmail } from '@/lib/supabase/env'
import { getSupabaseAdmin, getSupabaseServer } from '@/lib/supabase/server'
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params

  const auth = await getSupabaseServer()
  if (!auth) {
    return NextResponse.json({ error: 'Sign-in not connected.' }, { status: 503 })
  }
  const {
    data: { user },
  } = await auth.auth.getUser()
  if (!user || !isAdminEmail(user.email)) {
    return NextResponse.json({ error: 'Unauthorised.' }, { status: 401 })
  }

  if (!uuid.test(id)) {
    return NextResponse.json({ error: 'Invalid application.' }, { status: 400 })
  }

  let body: { status?: unknown }
  try {
    body = (await request.json()) as { status?: unknown }
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (
    typeof body.status !== 'string' ||
    !applicationStatuses.includes(body.status as (typeof applicationStatuses)[number])
  ) {
    return NextResponse.json({ error: 'Invalid status.' }, { status: 400 })
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase not connected.' }, { status: 503 })
  }

  const { error } = await supabase
    .from('applications')
    .update({
      status: body.status,
      status_changed_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: 'Could not update status.' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
