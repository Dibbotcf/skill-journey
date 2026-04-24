'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Clock, BookOpen, Star, Users } from 'lucide-react'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

interface CourseCardProps {
  course: any
  index?: number
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const imageUrl = course.thumbnail?.url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
  
  const hasDiscount = Boolean(course.discountPrice)
  const displayPrice = hasDiscount ? course.discountPrice : course.price

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/courses/${course.slug}`} className="block h-full">
        <div className="h-full flex flex-col group relative">
          
          {/* Thumbnail Container */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-soft transition-shadow duration-300">
            <Image
              src={imageUrl}
              alt={course.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Soft gradient overlay for badges */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="absolute top-3 left-3 flex gap-2">
              {course.badge && (
                <Badge variant="accent" className="shadow-sm bg-surface text-accent border-none">{course.badge.replace('-', ' ').toUpperCase()}</Badge>
              )}
            </div>
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                <svg className="w-5 h-5 text-accent ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col flex-grow px-1">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[11px] font-bold text-accent uppercase tracking-wider">
                {course.category?.replace('-', ' ')}
              </span>
            </div>

            <h3 className="text-base font-bold text-text-primary leading-snug mb-1 line-clamp-2 group-hover:text-accent transition-colors">
              {course.title}
            </h3>
            
            <p className="text-sm text-text-muted mb-3">
              {course.instructor?.name || 'SkillJourney Instructor'}
            </p>

            <div className="flex items-center gap-4 text-xs font-medium text-text-secondary mb-4 mt-auto">
               <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {course.totalDuration || '10h 30m'}
               </div>
               <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                {course.enrolledCount || '1.2k'}
               </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
