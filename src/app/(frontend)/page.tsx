import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import CourseCard from '@/components/courses/CourseCard'
import Button from '@/components/ui/Button'
import { ArrowRight, Code, Database, Layout, LineChart, Server, Smartphone, Star, PlayCircle, ShieldCheck } from 'lucide-react'

const categories = [
  { id: 'ui-ux', label: 'UI/UX Design', icon: <Layout className="w-5 h-5" /> },
  { id: 'fullstack-web', label: 'Web Development', icon: <Code className="w-5 h-5" /> },
  { id: 'marketing', label: 'Digital Marketing', icon: <LineChart className="w-5 h-5" /> },
  { id: 'data-analytics', label: 'Data Analytics', icon: <Database className="w-5 h-5" /> },
  { id: 'mobile-app', label: 'Mobile Apps', icon: <Smartphone className="w-5 h-5" /> },
  { id: 'ai', label: 'AI & Machine Learning', icon: <Server className="w-5 h-5" /> },
]

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })

  const featuredCourses = await payload.find({
    collection: 'courses',
    where: {
      isFeatured: { equals: true },
    },
    limit: 6,
    sort: '-createdAt',
  })

  // Dummy trending for UI purposes if featured is low
  const trendingCourses = featuredCourses.docs.length > 0 ? featuredCourses.docs : []

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Subtle background abstract shapes */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] rounded-full bg-accent-light/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] rounded-full bg-success-light/30 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-left">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-text-primary mb-6 leading-[1.1]">
              Explore your creativity with thousands of hands-on classes.
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-xl mb-10 leading-relaxed">
              Learn new skills, discover your passions, and build your professional portfolio with expert-led courses designed for real-world impact.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link href="/auth/register">
                <Button size="xl" className="shadow-soft px-8">
                  Get Started for Free
                </Button>
              </Link>
              <Link href="/courses">
                <Button variant="secondary" size="xl" leftIcon={<PlayCircle className="w-5 h-5" />}>
                  Explore Classes
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 hidden md:block">
            <div className="relative aspect-square max-w-[500px] ml-auto rounded-[40px] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                alt="Students learning and collaborating"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Chips (Horizontal Scroll) */}
      <section className="py-6 border-y border-border bg-surface-elevated overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center gap-4 overflow-x-auto hide-scrollbar pb-2 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
             <span className="text-sm font-semibold text-text-muted shrink-0 mr-4">TRENDING TOPICS:</span>
             {categories.map(cat => (
               <Link 
                key={cat.id} 
                href={`/courses?category=${cat.id}`}
                className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-surface border border-border rounded-full text-sm font-medium text-text-secondary hover:border-accent hover:text-accent shadow-sm transition-colors"
               >
                 {cat.icon}
                 {cat.label}
               </Link>
             ))}
           </div>
        </div>
      </section>

      {/* Featured Courses (Horizontal Scroll) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Recommended for You</h2>
              <p className="text-text-secondary">Based on your interests in Web Development and Design</p>
            </div>
            <Link href="/courses" className="hidden md:flex text-accent font-semibold hover:text-accent-hover transition-colors items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 pb-8">
            {featuredCourses.docs.length > 0 ? (
              featuredCourses.docs.map((course, i) => (
                <div key={course.id} className="w-[280px] sm:w-[320px] shrink-0">
                  <CourseCard course={course} index={i} />
                </div>
              ))
            ) : (
              <div className="w-full text-center py-16 text-text-muted border border-dashed border-border rounded-2xl bg-surface">
                No featured courses found. Run the seed script or add courses via the Admin panel.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending Courses Grid */}
      <section className="py-20 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-text-primary mb-3">Trending Now</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Explore the most popular courses our community is taking right now.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {trendingCourses.length > 0 ? (
              trendingCourses.slice(0, 8).map((course, i) => (
                <CourseCard key={course.id} course={course} index={i} />
              ))
            ) : (
              [1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton h-72 w-full" />
              ))
            )}
          </div>
          
          <div className="text-center">
            <Link href="/courses">
              <Button variant="outline" size="lg" className="px-8">Browse All Classes</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-text-primary mb-6 leading-tight">
                Curated Learning Paths to reach your goals
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Not sure where to start? Our experts have crafted step-by-step roadmaps to take you from absolute beginner to job-ready professional.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-text-primary font-medium">
                  <div className="w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
                  Structured curriculum
                </li>
                <li className="flex items-center gap-3 text-text-primary font-medium">
                  <div className="w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
                  Hands-on capstone projects
                </li>
                <li className="flex items-center gap-3 text-text-primary font-medium">
                  <div className="w-6 h-6 rounded-full bg-success-light text-success flex items-center justify-center"><ShieldCheck className="w-4 h-4" /></div>
                  Certificate of completion
                </li>
              </ul>
              <Button size="lg">Explore Paths</Button>
            </div>
            
            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
               {/* Roadmap Cards */}
               <div className="bg-surface p-6 rounded-2xl shadow-soft border border-border hover:shadow-card transition-shadow">
                 <div className="w-12 h-12 bg-accent-light text-accent rounded-xl flex items-center justify-center mb-4"><Code className="w-6 h-6" /></div>
                 <h3 className="text-lg font-bold text-text-primary mb-2">Frontend Developer</h3>
                 <p className="text-sm text-text-muted">Master React, Next.js and modern CSS.</p>
               </div>
               <div className="bg-surface p-6 rounded-2xl shadow-soft border border-border hover:shadow-card transition-shadow mt-0 sm:mt-8">
                 <div className="w-12 h-12 bg-success-light text-success rounded-xl flex items-center justify-center mb-4"><Layout className="w-6 h-6" /></div>
                 <h3 className="text-lg font-bold text-text-primary mb-2">UX/UI Designer</h3>
                 <p className="text-sm text-text-muted">Learn Figma, user research, and wireframing.</p>
               </div>
               <div className="bg-surface p-6 rounded-2xl shadow-soft border border-border hover:shadow-card transition-shadow">
                 <div className="w-12 h-12 bg-warning-light text-warning rounded-xl flex items-center justify-center mb-4"><LineChart className="w-6 h-6" /></div>
                 <h3 className="text-lg font-bold text-text-primary mb-2">Growth Marketer</h3>
                 <p className="text-sm text-text-muted">SEO, performance marketing and analytics.</p>
               </div>
               <div className="bg-surface p-6 rounded-2xl shadow-soft border border-border hover:shadow-card transition-shadow mt-0 sm:mt-8">
                 <div className="w-12 h-12 bg-danger-light text-danger rounded-xl flex items-center justify-center mb-4"><Database className="w-6 h-6" /></div>
                 <h3 className="text-lg font-bold text-text-primary mb-2">Backend Engineer</h3>
                 <p className="text-sm text-text-muted">Node.js, Databases, and API Design.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Invest in your career today</h2>
        <p className="text-accent-light text-lg mb-10 max-w-2xl mx-auto">
          Get unlimited access to thousands of inspiring classes and join a community of lifelong learners.
        </p>
        <Link href="/auth/register">
          <button className="bg-white text-accent font-bold py-4 px-10 rounded-full shadow-card hover:shadow-card-hover hover:scale-105 transition-all">
            Get Started Free
          </button>
        </Link>
      </section>
    </div>
  )
}
