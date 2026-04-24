import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import { z } from 'zod'

const orderSchema = z.object({
  courseId: z.string().min(1),
  paymentMethod: z.enum(['bkash', 'nagad', 'rocket', 'bank']),
  transactionId: z.string().min(3),
  phoneNumber: z.string().min(10),
  proofImageId: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const parsed = orderSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data', details: parsed.error.flatten() }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })

    // Check if course exists
    const course = await payload.findByID({
      collection: 'courses',
      id: parsed.data.courseId,
      depth: 0,
    })

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 })
    }

    // Check if user already owns this course
    const user = await payload.findByID({
      collection: 'users',
      id: session.user.id!,
      depth: 0,
    })
    const purchased = (user.purchasedCourses as string[]) || []
    if (purchased.includes(parsed.data.courseId)) {
      return NextResponse.json({ error: 'You already own this course' }, { status: 409 })
    }

    // Check for existing pending order
    const existingOrders = await payload.find({
      collection: 'orders',
      where: {
        and: [
          { user: { equals: session.user.id } },
          { course: { equals: parsed.data.courseId } },
          { status: { equals: 'pending' } },
        ],
      },
    })
    if (existingOrders.totalDocs > 0) {
      return NextResponse.json({ error: 'You already have a pending order for this course' }, { status: 409 })
    }

    // Create the order
    const orderData: any = {
      user: session.user.id,
      course: parsed.data.courseId,
      amount: course.discountPrice || course.price,
      paymentMethod: parsed.data.paymentMethod,
      transactionId: parsed.data.transactionId,
      phoneNumber: parsed.data.phoneNumber,
      status: 'pending',
    }
    if (parsed.data.proofImageId) {
      orderData.proofImage = parsed.data.proofImageId
    }

    const order = await payload.create({
      collection: 'orders',
      data: orderData,
    })

    // Send WhatsApp notification to admin (non-blocking)
    sendAdminNotification(
      session.user.name || 'Unknown',
      course.title as string,
      parsed.data.paymentMethod,
      parsed.data.transactionId,
    ).catch(console.error)

    return NextResponse.json({ success: true, orderId: order.id }, { status: 201 })
  } catch (err) {
    console.error('Order creation error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = await getPayload({ config: configPromise })

    const where: any =
      (session.user as any).role === 'admin'
        ? {}
        : { user: { equals: session.user.id } }

    const orders = await payload.find({
      collection: 'orders',
      where,
      sort: '-createdAt',
      depth: 2,
    })

    return NextResponse.json(orders)
  } catch (err) {
    console.error('Orders fetch error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function sendAdminNotification(
  userName: string,
  courseName: string,
  method: string,
  txId: string,
) {
  const token = process.env.WHATSAPP_TOKEN
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const adminNumber = process.env.WHATSAPP_ADMIN_NUMBER

  if (!token || !phoneId || !adminNumber) return

  const message = `🔔 New course purchase request!\n\n👤 Student: ${userName}\n📚 Course: ${courseName}\n💳 Method: ${method.toUpperCase()}\n🔢 TX ID: ${txId}\n\nVisit /admin to approve or reject.`

  await fetch(`https://graph.facebook.com/v18.0/${phoneId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: adminNumber,
      type: 'text',
      text: { body: message },
    }),
  })
}
