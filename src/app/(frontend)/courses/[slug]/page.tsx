import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { CheckCircle2, PlayCircle, Clock, BarChart, ShieldCheck } from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge, { DifficultyBadge } from '@/components/ui/Badge'
import CurriculumAccordion from '@/components/courses/CurriculumAccordion'
import VideoPlayer from '@/components/courses/VideoPlayer'

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config: configPromise })

  const courses = await payload.find({
    collection: 'courses',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  if (courses.docs.length === 0) return notFound()
  const course = courses.docs[0]

  const hasDiscount = Boolean(course.discountPrice)
  const displayPrice = hasDiscount ? course.discountPrice : course.price

  // Render RichText (very basic stub - ideally use payload's rich text renderer)
  const renderRichText = (content: any) => {
    if (!content) return null
    // In Payload 3 Lexical, it's a JSON structure. 
    // For simplicity in this demo, we'll assume there's a plain text extraction or we map it.
    // Real implementation would use @payloadcms/richtext-lexical/react
    return (
      <div className="prose prose-dark max-w-none">
        <p>{course.shortDescription}</p>
        <p className="mt-4 text-sm opacity-80">(Detailed Lexical Rich Text content goes here. The database stores it as a JSON tree. For full rendering, use the Lexical React renderer.)</p>
      </div>
    )
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden border-b border-border bg-surface">
        <div className="absolute inset-0 bg-hero-gradient opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Info */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="muted">{course.category?.replace('-', ' ').toUpperCase()}</Badge>
                {course.badge && <Badge variant={course.badge}>{course.badge.replace('-', ' ').toUpperCase()}</Badge>}
                <DifficultyBadge level={course.difficultyLevel as string} />
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary leading-tight">
                {course.title}
              </h1>
              
              <p className="text-lg text-text-muted">
                {course.shortDescription}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-text-secondary pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-elevated">
                    {course.instructor?.photo ? (
                      <Image src={(course.instructor.photo as any).url} alt={course.instructor.name} width={32} height={32} className="object-cover w-full h-full" />
                    ) : (
                      <div className="w-full h-full bg-accent-gradient flex items-center justify-center text-white font-bold">{course.instructor?.name?.[0]}</div>
                    )}
                  </div>
                  <span>By <span className="font-semibold text-text-primary">{course.instructor?.name || 'Skill Journey Expert'}</span></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent" />
                  {course.totalDuration || 'Self-paced'}
                </div>
                <div className="flex items-center gap-1.5">
                  <BarChart className="w-4 h-4 text-accent" />
                  Level: <span className="capitalize">{course.difficultyLevel}</span>
                </div>
              </div>
            </div>

            {/* Right: Preview Video */}
            <div className="relative z-20">
              <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full opacity-50 pointer-events-none" />
              {course.previewVideoUrl ? (
                <VideoPlayer url={course.previewVideoUrl} title="Course Preview" />
              ) : (
                <div className="aspect-video rounded-2xl overflow-hidden shadow-card border border-border relative">
                  <Image src={(course.thumbnail as any).url} alt={course.title as string} fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <PlayCircle className="w-16 h-16 text-white opacity-80" />
                  </div>
                </div>
              )}
            </div>
            
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column: Details */}
            <div className="flex-1 space-y-16">
              
              {/* What You'll Learn */}
              {course.whatYoullLearn && course.whatYoullLearn.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">What You'll Learn</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 glass rounded-2xl border border-border">
                    {course.whatYoullLearn.map((item: any, i: number) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span className="text-text-secondary text-sm">{item.item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-6">Course Description</h2>
                {renderRichText(course.description)}
              </div>

              {/* Curriculum */}
              <div>
                <h2 className="text-2xl font-bold text-text-primary mb-6">Curriculum</h2>
                <CurriculumAccordion phases={course.phases as any[]} />
              </div>

              {/* Instructor */}
              {course.instructor && (
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-6">Your Instructor</h2>
                  <div className="flex items-start gap-6 p-6 glass rounded-2xl border border-border">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-elevated shrink-0 relative">
                      {course.instructor.photo ? (
                        <Image src={(course.instructor.photo as any).url} alt={course.instructor.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full bg-accent-gradient flex items-center justify-center text-white text-3xl font-bold">{course.instructor.name[0]}</div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">{course.instructor.name}</h3>
                      <p className="text-accent text-sm font-medium mb-3">{course.instructor.title}</p>
                      <p className="text-text-muted text-sm">{course.instructor.bio}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Sticky Purchase Sidebar */}
            <div className="w-full lg:w-[400px] shrink-0">
              <div className="sticky top-24 glass-strong p-8 rounded-3xl border border-border shadow-card">
                
                <div className="mb-6">
                  <div className="text-sm text-text-muted mb-1">One-time payment for lifetime access</div>
                  <div className="flex items-end gap-3">
                    <span className="text-4xl font-extrabold text-text-primary">
                      ৳{Number(displayPrice).toLocaleString()}
                    </span>
                    {hasDiscount && (
                      <span className="text-xl text-text-muted line-through mb-1">
                        ৳{Number(course.price).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <Link href={`/checkout/${course.id}`} className="block w-full">
                  <Button size="xl" fullWidth className="shadow-glow mb-4 text-lg">
                    Buy Now
                  </Button>
                </Link>

                <p className="text-xs text-center text-text-muted mb-8">
                  Secure manual payment via bKash, Nagad, Rocket, or Bank.
                </p>

                <div className="space-y-4 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <ShieldCheck className="w-5 h-5 text-success" />
                    Lifetime access to all content
                  </div>
                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    Downloadable resources & code
                  </div>
                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    Certificate of completion
                  </div>
                  <div className="flex items-center gap-3 text-sm text-text-secondary">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    Real-world projects
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
