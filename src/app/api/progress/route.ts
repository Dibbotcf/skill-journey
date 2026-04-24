import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import { z } from 'zod'

const progressSchema = z.object({
  courseId: z.string(),
  lessonId: z.string(),
  totalLessons: z.number(),
})

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const parsed = progressSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 })
    }

    const { courseId, lessonId, totalLessons } = parsed.data
    const payload = await getPayload({ config: configPromise })

    // Find existing progress record
    const existing = await payload.find({
      collection: 'progress',
      where: {
        and: [
          { user: { equals: session.user.id } },
          { course: { equals: courseId } },
        ],
      },
      limit: 1,
    })

    const now = new Date().toISOString()

    if (existing.totalDocs === 0) {
      // Create new progress record
      const newProgress = await payload.create({
        collection: 'progress',
        data: {
          user: session.user.id!,
          course: courseId,
          completedLessons: [{ lessonId, completedAt: now }],
          percentage: Math.round((1 / totalLessons) * 100),
          isCompleted: totalLessons === 1,
          lastAccessedLesson: lessonId,
        },
      })
      return NextResponse.json(newProgress)
    }

    const record = existing.docs[0]
    const completed = (record.completedLessons as any[]) || []
    
    // Check if lesson already completed
    if (completed.some((l) => l.lessonId === lessonId)) {
      return NextResponse.json(record)
    }

    const updatedCompleted = [...completed, { lessonId, completedAt: now }]
    const percentage = Math.round((updatedCompleted.length / totalLessons) * 100)
    const isCompleted = percentage >= 100

    const updated = await payload.update({
      collection: 'progress',
      id: record.id,
      data: {
        completedLessons: updatedCompleted,
        percentage,
        isCompleted,
        lastAccessedLesson: lessonId,
        certificateIssued: isCompleted ? true : record.certificateIssued,
      },
    })

    return NextResponse.json(updated)
  } catch (err) {
    console.error('Progress update error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')

    const payload = await getPayload({ config: configPromise })

    const where: any = { user: { equals: session.user.id } }
    if (courseId) {
      where.course = { equals: courseId }
    }

    const progress = await payload.find({
      collection: 'progress',
      where,
      depth: 0,
    })

    return NextResponse.json(progress.docs)
  } catch (err) {
    console.error('Progress fetch error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
