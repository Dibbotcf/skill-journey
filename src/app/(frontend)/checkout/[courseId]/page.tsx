import { notFound, redirect } from 'next/navigation'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import PaymentForm from '@/components/checkout/PaymentForm'
import { ShieldCheck } from 'lucide-react'

export default async function CheckoutPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  
  // Must be logged in to checkout
  const session = await auth()
  if (!session?.user) {
    redirect(`/auth/login?callbackUrl=/checkout/${courseId}`)
  }

  const payload = await getPayload({ config: configPromise })

  const course = await payload.findByID({
    collection: 'courses',
    id: courseId,
  })

  if (!course) return notFound()

  // Check if user already owns it
  const user = await payload.findByID({
    collection: 'users',
    id: session.user.id!,
  })
  
  const purchased = (user.purchasedCourses as any[]) || []
  if (purchased.some(c => c === courseId || c.id === courseId)) {
    redirect(`/dashboard?message=already_owned`)
  }

  // Check if there is already a pending order
  const existingOrders = await payload.find({
    collection: 'orders',
    where: {
      and: [
        { user: { equals: session.user.id } },
        { course: { equals: courseId } },
        { status: { equals: 'pending' } }
      ]
    }
  })

  if (existingOrders.totalDocs > 0) {
    redirect(`/dashboard?message=order_pending`)
  }

  const amount = course.discountPrice || course.price

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
        
        {/* Left: Summary */}
        <div className="w-full lg:w-1/3 shrink-0">
          <h1 className="text-3xl font-bold text-text-primary mb-8">Order Summary</h1>
          
          <div className="glass rounded-3xl overflow-hidden border border-border shadow-card mb-6">
            <div className="relative aspect-video">
              <Image 
                src={(course.thumbnail as any).url} 
                alt={course.title as string} 
                fill 
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg text-text-primary mb-2">{course.title}</h3>
              <p className="text-sm text-text-muted mb-6">{course.shortDescription}</p>
              
              <div className="space-y-3 pt-6 border-t border-border">
                <div className="flex justify-between text-text-secondary text-sm">
                  <span>Original Price</span>
                  <span>৳{Number(course.price).toLocaleString()}</span>
                </div>
                {course.discountPrice && (
                  <div className="flex justify-between text-success text-sm font-medium">
                    <span>Discount</span>
                    <span>-৳{(Number(course.price) - Number(course.discountPrice)).toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-text-primary font-bold text-lg pt-3 border-t border-border/50">
                  <span>Total Due</span>
                  <span className="text-accent">৳{Number(amount).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-success/5 border border-success/20 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
            <p className="text-xs text-text-secondary leading-relaxed">
              Your payment is secure. Course access will be granted immediately after admin verification (usually within 15-30 minutes).
            </p>
          </div>
        </div>

        {/* Right: Payment Form */}
        <div className="w-full lg:w-2/3">
          <PaymentForm courseId={courseId} amount={amount as number} />
        </div>

      </div>
    </div>
  )
}
