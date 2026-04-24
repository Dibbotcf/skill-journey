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
    const body = await request.json().catch(() => ({}))
    const payload = await getPayload({ config: configPromise })

    const order = await payload.update({
      collection: 'orders',
      id,
      data: {
        status: 'rejected',
        adminNote: body.reason || 'Payment could not be verified.',
      },
      depth: 2,
    })

    return NextResponse.json({ success: true, order })
  } catch (err) {
    console.error('Order rejection error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
