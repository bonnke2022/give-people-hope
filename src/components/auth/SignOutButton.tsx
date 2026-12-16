'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type Props = {
  redirectTo?: string
  className?: string
}

export function SignOutButton({
  redirectTo = '/',
  className = 'btn btn-ghost px-4 py-2 text-sm',
}: Props) {
  const router = useRouter()

  async function signOut() {
    const supabase = createClient()
    if (!supabase) return
    await supabase.auth.signOut()
    router.push(redirectTo)
    router.refresh()
  }

  return (
    <button type="button" className={className} onClick={signOut}>
      Sign out
    </button>
  )
}
