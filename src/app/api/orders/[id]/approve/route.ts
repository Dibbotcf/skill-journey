import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth()
    if (!session?.user || (session.user as any).role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { id } = await params
    const payload = await getPayload({ config: configPromise })

    const order = await payload.update({
      collection: 'orders',
      id,
      data: { status: 'approved' },
      depth: 2,
    })

    return NextResponse.json({ success: true, order })
  } catch (err) {
    console.error('Order approval error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
