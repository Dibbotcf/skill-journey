'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, PlayCircle, FileText, Download, Lock, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

interface CurriculumAccordionProps {
  phases: any[]
  courseId?: string
  isEnrolled?: boolean
  completedLessonIds?: string[]
}

export default function CurriculumAccordion({ 
  phases, 
  courseId,
  isEnrolled = false,
  completedLessonIds = []
}: CurriculumAccordionProps) {
  const [openPhaseIndex, setOpenPhaseIndex] = useState<number>(0)

  if (!phases || phases.length === 0) return null

  return (
    <div className="space-y-4">
      {phases.map((phase, index) => {
        const isOpen = openPhaseIndex === index
        const phaseLessons = phase.lessons || []
        
        return (
          <div key={index} className="glass-strong rounded-2xl overflow-hidden border border-border">
            {/* Phase Header */}
            <button
              onClick={() => setOpenPhaseIndex(isOpen ? -1 : index)}
              className="w-full px-6 py-5 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
            >
              <div>
                <h4 className="text-lg font-bold text-text-primary mb-1">
                  Phase {index + 1}: {phase.phaseTitle}
                </h4>
                {phase.phaseDescription && (
                  <p className="text-sm text-text-muted line-clamp-1">{phase.phaseDescription}</p>
                )}
                <div className="text-xs text-accent mt-2 font-medium">
                  {phaseLessons.length} lessons
                </div>
              </div>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shrink-0 border border-border ml-4"
              >
                <ChevronDown className="w-5 h-5 text-text-muted" />
              </motion.div>
            </button>

            {/* Lessons List */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-border bg-surface/30"
                >
                  <div className="p-2 space-y-1">
                    {phaseLessons.map((lesson: any, lIndex: number) => {
                      const isCompleted = completedLessonIds.includes(lesson.id)
                      const isLocked = !isEnrolled && !lesson.isFreePreview
                      
                      const Icon = isCompleted ? CheckCircle2 : (isLocked ? Lock : PlayCircle)
                      
                      return (
                        <div
                          key={lIndex}
                          className={`
                            flex items-center justify-between p-3 rounded-xl transition-colors
                            ${isLocked ? 'opacity-60 grayscale-[0.5]' : 'hover:bg-white/5'}
                            ${isCompleted ? 'bg-success/5' : ''}
                          `}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`
                              flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                              ${isCompleted ? 'bg-success/20 text-success' : (isLocked ? 'bg-surface text-text-muted' : 'bg-accent/20 text-accent')}
                            `}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <span className="text-sm font-medium text-text-primary">
                                {index + 1}.{lIndex + 1} {lesson.title}
                              </span>
                              <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
                                {lesson.duration && <span>{lesson.duration}</span>}
                                {lesson.isFreePreview && !isEnrolled && (
                                  <span className="text-accent bg-accent/10 px-1.5 py-0.5 rounded uppercase text-[10px] font-bold">Free Preview</span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* Actions / Info icons */}
                          <div className="flex items-center gap-2 text-text-muted">
                            {lesson.notes && <FileText className="w-4 h-4" title="Has Notes" />}
                            {lesson.resources?.length > 0 && <Download className="w-4 h-4" title="Downloadable Resources" />}
                            
                            {isEnrolled && !isLocked && courseId && (
                              <Link 
                                href={`/learn/${courseId}/${lesson.id}`}
                                className="ml-2 text-xs font-semibold text-accent hover:text-accent-light px-3 py-1.5 bg-accent/10 rounded-lg transition-colors"
                              >
                                View
                              </Link>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
