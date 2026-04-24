import { getPayload } from 'payload'
import configPromise from '@payload-config'
import CourseCard from '@/components/courses/CourseCard'
import { Search, Filter } from 'lucide-react'

// Map categories to labels
const CATEGORIES: Record<string, string> = {
  'fullstack-web': 'Full-Stack Web Development',
  'saas': 'SaaS Product Development',
  'seo-marketing': 'SEO & Digital Marketing',
  'ui-ux': 'UI/UX Design',
  'mobile-app': 'Mobile App Development',
  'software-engineering': 'Software Engineering',
  'database-backend': 'Database & Backend',
  'data-analytics': 'Data Analytics',
}

interface PageProps {
  searchParams: Promise<{
    category?: string
    q?: string
    difficulty?: string
  }>
}

export default async function CoursesPage({ searchParams }: PageProps) {
  const { category, q, difficulty } = await searchParams
  const payload = await getPayload({ config: configPromise })

  const where: any = { and: [] }

  if (category) {
    where.and.push({ category: { equals: category } })
  }
  if (difficulty) {
    where.and.push({ difficultyLevel: { equals: difficulty } })
  }
  if (q) {
    where.and.push({
      or: [
        { title: { like: q } },
        { shortDescription: { like: q } },
      ],
    })
  }

  // Remove empty `and` to avoid Payload errors
  const finalWhere = where.and.length > 0 ? where : undefined

  const courses = await payload.find({
    collection: 'courses',
    where: finalWhere,
    sort: '-createdAt',
    limit: 100, // For demo purposes, fetch all
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          {category ? CATEGORIES[category] || 'Courses' : 'All Courses'}
        </h1>
        <p className="text-lg text-text-muted">
          Browse our collection of premium, project-based courses.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar (Static for now, could be made client-side) */}
        <aside className="w-full lg:w-64 shrink-0 space-y-8">
          {/* Search Placeholder - ideally client-side component */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                type="text" 
                defaultValue={q || ''}
                placeholder="Search courses..." 
                className="w-full pl-9 pr-4 py-2 bg-surface border border-border rounded-xl text-sm focus:outline-none focus:border-accent"
                readOnly // Static in Server Component unless wrapped in form/client component
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-text-primary mb-3 flex items-center gap-2">
              <Filter className="w-4 h-4" /> Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/courses" className={`text-sm block py-1 transition-colors ${!category ? 'text-accent font-semibold' : 'text-text-secondary hover:text-text-primary'}`}>
                  All Categories
                </a>
              </li>
              {Object.entries(CATEGORIES).map(([val, label]) => (
                <li key={val}>
                  <a href={`/courses?category=${val}`} className={`text-sm block py-1 transition-colors ${category === val ? 'text-accent font-semibold' : 'text-text-secondary hover:text-text-primary'}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Course Grid */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-sm text-text-muted">
              Showing <span className="font-semibold text-text-primary">{courses.docs.length}</span> courses
            </span>
          </div>

          {courses.docs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.docs.map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-border rounded-2xl glass">
              <h3 className="text-xl font-semibold text-text-primary mb-2">No courses found</h3>
              <p className="text-text-muted mb-6">Try adjusting your filters or search query.</p>
              <a href="/courses" className="text-accent hover:underline">Clear all filters</a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
