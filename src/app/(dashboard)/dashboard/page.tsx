import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import Image from 'next/image'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import ProgressRing from '@/components/ui/ProgressRing'
import { PlayCircle, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ payment_success?: string, message?: string }> }) {
  const session = await auth()
  const { payment_success, message } = await searchParams
  const payload = await getPayload({ config: configPromise })

  const user = await payload.findByID({
    collection: 'users',
    id: session!.user.id!,
    depth: 1, // To get course titles and thumbnails
  })

  // Get pending orders
  const pendingOrders = await payload.find({
    collection: 'orders',
    where: {
      and: [
        { user: { equals: session!.user.id } },
        { status: { equals: 'pending' } }
      ]
    },
    depth: 1
  })

  // Get progress records
  const progressRecords = await payload.find({
    collection: 'progress',
    where: { user: { equals: session!.user.id } },
    depth: 0
  })

  const purchasedCourses = (user.purchasedCourses || []) as any[]

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto">
      
      {/* Messages */}
      {payment_success && (
        <div className="mb-8 p-4 bg-success/10 border border-success/30 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
          <p className="text-sm text-text-primary">
            Payment submitted successfully! Course access will be granted once the admin verifies the transaction.
          </p>
        </div>
      )}
      {message === 'already_owned' && (
        <div className="mb-8 p-4 bg-accent/10 border border-accent/30 rounded-xl flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
          <p className="text-sm text-text-primary">You already own this course. You can access it below.</p>
        </div>
      )}
      {message === 'order_pending' && (
        <div className="mb-8 p-4 bg-warning/10 border border-warning/30 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-warning shrink-0" />
          <p className="text-sm text-text-primary">You already have a pending order for this course. Please wait for verification.</p>
        </div>
      )}

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Welcome back, {session?.user.name?.split(' ')[0]}!</h1>
        <p className="text-text-muted">Pick up where you left off and keep learning.</p>
      </div>

      {/* Pending Orders Section */}
      {pendingOrders.totalDocs > 0 && (
        <div className="mb-12">
          <h2 className="text-lg font-bold text-text-primary mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-warning animate-pulse" />
            Pending Verification
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingOrders.docs.map((order: any) => (
              <div key={order.id} className="p-4 glass rounded-2xl border border-warning/30 flex items-center gap-4">
                <div className="w-16 h-12 rounded-lg bg-surface-elevated relative overflow-hidden shrink-0">
                  <Image src={order.course.thumbnail?.url} alt="" fill className="object-cover opacity-50" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary text-sm line-clamp-1">{order.course.title}</h4>
                  <p className="text-xs text-warning mt-1 font-medium">Pending Admin Verification</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Courses Section */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-text-primary">My Courses</h2>
      </div>

      {purchasedCourses.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {purchasedCourses.map(course => {
            const prog = progressRecords.docs.find((p: any) => p.course === course.id)
            const percentage = prog ? (prog.percentage as number) : 0
            
            // Find first lesson logic: get first phase, first lesson
            const firstLessonId = course.phases?.[0]?.lessons?.[0]?.id
            const resumeLessonId = prog?.lastAccessedLesson || firstLessonId

            return (
              <Card key={course.id} padding="none" className="flex flex-col sm:flex-row overflow-hidden border border-border group">
                <div className="w-full sm:w-48 h-40 sm:h-auto relative shrink-0">
                  <Image src={course.thumbnail?.url} alt="" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg text-text-primary mb-1 line-clamp-2 group-hover:text-accent transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
                    <Clock className="w-3.5 h-3.5" />
                    {course.totalDuration || 'Self-paced'}
                  </div>

                  <div className="mt-auto flex items-end justify-between">
                    <div className="flex items-center gap-4">
                      <ProgressRing percentage={percentage} size={50} strokeWidth={4} />
                      <div className="hidden sm:block text-xs font-medium text-text-secondary">
                        {percentage === 100 ? 'Completed!' : percentage === 0 ? 'Not started' : 'In progress'}
                      </div>
                    </div>
                    
                    {resumeLessonId ? (
                      <Link href={`/learn/${course.id}/${resumeLessonId}`}>
                        <Button size="sm" rightIcon={<PlayCircle className="w-4 h-4" />}>
                          {percentage === 0 ? 'Start Course' : 'Resume'}
                        </Button>
                      </Link>
                    ) : (
                      <span className="text-xs text-text-muted">No lessons available</span>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="py-20 text-center glass rounded-3xl border border-border">
          <div className="w-20 h-20 bg-surface-elevated rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-xl font-bold text-text-primary mb-2">You don't own any courses yet</h3>
          <p className="text-text-muted mb-8 max-w-md mx-auto">
            Browse our catalog and enroll in a course to start your learning journey today.
          </p>
          <Link href="/courses">
            <Button size="lg" className="shadow-glow-sm">Explore Courses</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
