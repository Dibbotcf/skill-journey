import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import VideoPlayer from '@/components/courses/VideoPlayer'
import CurriculumAccordion from '@/components/courses/CurriculumAccordion'
import Button from '@/components/ui/Button'
import { ChevronLeft, ChevronRight, CheckCircle, FileText, Download, Award } from 'lucide-react'

// Helper component for marking lesson complete on client
import MarkCompleteButton from './MarkCompleteButton'

export default async function LessonPage({ params }: { params: Promise<{ courseId: string, lessonId: string }> }) {
  const { courseId, lessonId } = await params
  
  const session = await auth()
  if (!session?.user) {
    redirect(`/auth/login?callbackUrl=/learn/${courseId}/${lessonId}`)
  }

  const payload = await getPayload({ config: configPromise })

  // Validate access
  const user = await payload.findByID({ collection: 'users', id: session.user.id! })
  const purchased = (user.purchasedCourses as any[]) || []
  const hasAccess = purchased.some(c => c === courseId || c.id === courseId) || session.user.role === 'admin'

  const course = await payload.findByID({ collection: 'courses', id: courseId })
  if (!course) return notFound()

  // Flatten lessons to find current, next, prev
  const phases = course.phases || []
  let allLessons: any[] = []
  phases.forEach((p: any) => {
    if (p.lessons) allLessons = [...allLessons, ...p.lessons]
  })

  const currentLessonIndex = allLessons.findIndex(l => l.id === lessonId)
  if (currentLessonIndex === -1) return notFound()

  const lesson = allLessons[currentLessonIndex]
  const prevLesson = currentLessonIndex > 0 ? allLessons[currentLessonIndex - 1] : null
  const nextLesson = currentLessonIndex < allLessons.length - 1 ? allLessons[currentLessonIndex + 1] : null

  // If not enrolled and not free preview, block
  if (!hasAccess && !lesson.isFreePreview) {
    redirect(`/courses/${course.slug}`)
  }

  // Get progress
  const progressRes = await payload.find({
    collection: 'progress',
    where: {
      and: [
        { user: { equals: session.user.id } },
        { course: { equals: courseId } }
      ]
    }
  })
  
  const progress = progressRes.docs[0]
  const completedLessonIds = progress ? ((progress.completedLessons as any[])?.map(l => l.lessonId) || []) : []
  const isCompleted = completedLessonIds.includes(lessonId)

  // Render RichText (very basic stub)
  const renderRichText = (content: any) => {
    if (!content) return null
    return (
      <div className="prose prose-dark max-w-none text-sm text-text-secondary">
        <p>Lesson notes content would render here...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
      
      {/* Left: Player & Content */}
      <div className="flex-1 overflow-y-auto bg-background">
        <div className="max-w-4xl mx-auto p-4 lg:p-8">
          
          <div className="mb-6">
            <Link href="/dashboard" className="text-sm font-medium text-text-muted hover:text-accent transition-colors flex items-center gap-1 mb-4">
              <ChevronLeft className="w-4 h-4" /> Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-text-primary">{lesson.title}</h1>
          </div>

          <div className="mb-8">
            <VideoPlayer url={lesson.videoUrl as string} title={lesson.title as string} />
          </div>

          <div className="flex items-center justify-between mb-12 py-4 border-y border-border">
            <div className="flex items-center gap-2">
              {prevLesson && (
                <Link href={`/learn/${courseId}/${prevLesson.id}`}>
                  <Button variant="ghost" size="sm" leftIcon={<ChevronLeft className="w-4 h-4" />}>Previous</Button>
                </Link>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <MarkCompleteButton 
                courseId={courseId} 
                lessonId={lessonId} 
                totalLessons={allLessons.length}
                initiallyCompleted={isCompleted}
                nextLessonId={nextLesson?.id}
              />
              
              {nextLesson && (
                <Link href={`/learn/${courseId}/${nextLesson.id}`}>
                  <Button size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>Next Lesson</Button>
                </Link>
              )}
            </div>
          </div>

          {/* Lesson Tabs/Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
            <div className="md:col-span-2 space-y-8">
              {lesson.notes && (
                <div>
                  <h3 className="text-lg font-bold text-text-primary flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-accent" /> Notes
                  </h3>
                  <div className="p-6 glass rounded-2xl border border-border">
                    {renderRichText(lesson.notes)}
                  </div>
                </div>
              )}
              
              {lesson.assignment && (
                <div>
                  <h3 className="text-lg font-bold text-text-primary flex items-center gap-2 mb-4">
                    <CheckCircle className="w-5 h-5 text-warning" /> Assignment
                  </h3>
                  <div className="p-6 glass-strong rounded-2xl border border-warning/30 bg-warning/5">
                    <p className="text-sm text-text-secondary whitespace-pre-wrap">{lesson.assignment}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              {lesson.resources && lesson.resources.length > 0 && (
                <div>
                  <h3 className="text-lg font-bold text-text-primary flex items-center gap-2 mb-4">
                    <Download className="w-5 h-5 text-accent" /> Resources
                  </h3>
                  <div className="space-y-3">
                    {lesson.resources.map((res: any, i: number) => (
                      <a 
                        key={i} 
                        href={res.url || res.file?.url || '#'} 
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 glass rounded-xl border border-border hover:bg-white/5 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0 text-text-muted group-hover:text-accent transition-colors">
                          <Download className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-text-primary truncate">{res.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {progress?.percentage === 100 && (
                <div className="p-5 bg-gradient-to-br from-success/20 to-success/5 border border-success/30 rounded-2xl text-center">
                  <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3 text-success">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-text-primary mb-1">Course Completed!</h4>
                  <p className="text-xs text-text-muted mb-4">You've finished all lessons.</p>
                  <Button variant="success" size="sm" fullWidth>Download Certificate</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Sidebar Curriculum */}
      <div className="w-full lg:w-80 shrink-0 border-l border-border bg-surface flex flex-col h-full hidden lg:flex">
        <div className="p-4 border-b border-border bg-surface-elevated">
          <h3 className="font-bold text-text-primary mb-1">Course Content</h3>
          <p className="text-xs text-text-muted">{completedLessonIds.length} of {allLessons.length} lessons completed</p>
          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden mt-3">
            <div 
              className="h-full bg-success transition-all duration-500" 
              style={{ width: `${(completedLessonIds.length / allLessons.length) * 100}%` }}
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          <CurriculumAccordion 
            phases={phases} 
            courseId={courseId}
            isEnrolled={hasAccess}
            completedLessonIds={completedLessonIds}
          />
        </div>
      </div>
      
    </div>
  )
}
