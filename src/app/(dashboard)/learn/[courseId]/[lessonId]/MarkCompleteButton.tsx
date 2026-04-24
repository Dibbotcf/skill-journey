'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Circle } from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'

interface Props {
  courseId: string
  lessonId: string
  totalLessons: number
  initiallyCompleted: boolean
  nextLessonId?: string
}

export default function MarkCompleteButton({ courseId, lessonId, totalLessons, initiallyCompleted, nextLessonId }: Props) {
  const router = useRouter()
  const [isCompleted, setIsCompleted] = useState(initiallyCompleted)
  const [isLoading, setIsLoading] = useState(false)

  const handleToggle = async () => {
    if (isCompleted) return // Only allow marking as complete for now to prevent accidental regression
    
    setIsLoading(true)
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          lessonId,
          totalLessons
        })
      })

      if (!res.ok) throw new Error('Failed to update progress')
      
      setIsCompleted(true)
      toast.success('Lesson completed!')
      
      // Refresh to update sidebar progress
      router.refresh()
      
      // Optional: auto-advance
      // if (nextLessonId) router.push(`/learn/${courseId}/${nextLessonId}`)
    } catch (err) {
      toast.error('Could not update progress')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant={isCompleted ? 'success' : 'outline'}
      size="sm"
      onClick={handleToggle}
      isLoading={isLoading}
      disabled={isCompleted}
      leftIcon={isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
    >
      {isCompleted ? 'Completed' : 'Mark as Complete'}
    </Button>
  )
}
