import { createSession } from '@/lib/session'
import { NextResponse } from 'next/server'
import { BACKEND_URL } from '@/lib/constants'
import { redirect } from 'next/navigation'

export async function GET (req: NextResponse) {
  const { searchParams } = new URL(req.url)

  const accessToken = searchParams.get('accessToken')
  const userId = searchParams.get('userId')
  const name = searchParams.get('name')
  const avatar = searchParams.get('avatar')

  if (!accessToken || !userId || !name) throw new Error('Google oauth failed!')

  // Since this api is public, anyone with dummy data can create a session and get access.
  // So add a accessToken verification in backend server

  const res = await fetch(`${BACKEND_URL}/auth/verify-token`, {
    headers: {
      authorization: `Bearer ${accessToken}`
    }
  })

  if (res.status === 401) throw new Error('Jwt verification failed')

  await createSession({
    user: {
      id: userId,
      name,
      avatar: avatar ?? undefined
    },
    accessToken
  })

  redirect('/')
}
