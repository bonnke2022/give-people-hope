import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { getPublishableKey, getSupabaseUrl, isAdminEmail } from './env'

/** Keeps the auth session fresh and separates user/admin areas. */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request })

  const url = getSupabaseUrl()
  const key = getPublishableKey()
  if (!url || !key) return response

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value)
        })
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options)
        })
      },
    },
  })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname
  if (path.startsWith('/auth/')) return response

  if (!user && (path.startsWith('/account') || path.startsWith('/admin'))) {
    const redirect = request.nextUrl.clone()
    redirect.pathname = '/login'
    redirect.search = ''
    redirect.searchParams.set('next', path)
    return NextResponse.redirect(redirect)
  }

  if (user && (path === '/login' || path === '/signup')) {
    const redirect = request.nextUrl.clone()
    redirect.pathname = '/account'
    redirect.search = ''
    return NextResponse.redirect(redirect)
  }

  if (user && path.startsWith('/admin') && !isAdminEmail(user.email)) {
    const redirect = request.nextUrl.clone()
    redirect.pathname = '/account'
    redirect.search = ''
    redirect.searchParams.set('notice', 'admin_only')
    return NextResponse.redirect(redirect)
  }

  return response
}
