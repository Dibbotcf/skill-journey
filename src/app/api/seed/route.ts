import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

const dummyCourses = [
  {
    title: 'Full-Stack Web Development Bootcamp',
    slug: 'fullstack-bootcamp',
    category: 'fullstack-web',
    difficultyLevel: 'beginner',
    price: 6500,
    isFeatured: true,
    badge: 'best-deal',
    shortDescription: 'Master modern web development from scratch. Build real apps using Next.js, React, Node.js and MongoDB.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '48 hours',
    instructor: { name: 'Alex Johnson', title: 'Senior Software Engineer' },
    phases: [
      {
        phaseTitle: 'Frontend Foundations',
        lessons: [
          { title: 'HTML5 & Semantic Web', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '12:00', isFreePreview: true },
          { title: 'Advanced CSS Layouts', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '20:15' },
          { title: 'JavaScript ES6+', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '45:30' },
        ]
      },
      {
        phaseTitle: 'React & Next.js',
        lessons: [
          { title: 'React Hooks Deep Dive', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '35:20' },
          { title: 'Next.js App Router', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '40:10' },
        ]
      }
    ]
  },
  {
    title: 'Advanced UI/UX Design Masterclass',
    slug: 'ui-ux-masterclass',
    category: 'ui-ux',
    difficultyLevel: 'intermediate',
    price: 4500,
    discountPrice: 2999,
    isFeatured: true,
    badge: 'hot',
    shortDescription: 'Learn to design beautiful, user-centric interfaces. Master Figma, wireframing, and user psychology.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '32 hours',
    instructor: { name: 'Sarah Miller', title: 'Lead Product Designer' },
    phases: [
      {
        phaseTitle: 'UX Fundamentals',
        lessons: [
          { title: 'User Research Methods', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '25:00', isFreePreview: true },
          { title: 'Creating Personas', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '18:45' },
        ]
      },
      {
        phaseTitle: 'Figma Mastery',
        lessons: [
          { title: 'Auto Layout 101', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '30:20' },
          { title: 'Design Systems & Tokens', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '42:15' },
        ]
      }
    ]
  },
  {
    title: 'Data Analytics & Visualization',
    slug: 'data-analytics',
    category: 'data-analytics',
    difficultyLevel: 'beginner',
    price: 5500,
    isFeatured: true,
    shortDescription: 'Turn data into actionable insights using Python, Pandas, SQL, and Tableau.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '40 hours',
    instructor: { name: 'David Chen', title: 'Data Scientist' },
    phases: [
      {
        phaseTitle: 'SQL & Databases',
        lessons: [
          { title: 'Intro to SQL', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '22:00', isFreePreview: true },
          { title: 'Advanced Joins & Queries', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '34:10' },
        ]
      }
    ]
  },
  {
    title: 'The Ultimate SEO & Marketing Strategy',
    slug: 'seo-marketing',
    category: 'seo-marketing',
    difficultyLevel: 'beginner',
    price: 3500,
    isFeatured: true,
    badge: 'new',
    shortDescription: 'Dominate Google search rankings and build high-converting marketing campaigns.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '24 hours',
    instructor: { name: 'Emily Davis', title: 'Growth Marketer' },
    phases: [
      {
        phaseTitle: 'SEO Basics',
        lessons: [
          { title: 'Keyword Research', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '15:00', isFreePreview: true },
        ]
      }
    ]
  },
  {
    title: 'SaaS Product Development from Scratch',
    slug: 'saas-development',
    category: 'saas',
    difficultyLevel: 'advanced',
    price: 8500,
    discountPrice: 6500,
    isFeatured: true,
    shortDescription: 'Build, launch, and scale a profitable SaaS product. Includes payment integration and multi-tenancy.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '60 hours',
    instructor: { name: 'Mark Zuckerberg', title: 'Tech Founder' },
    phases: [
      {
        phaseTitle: 'Architecture',
        lessons: [
          { title: 'Multi-tenant DB Design', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '45:00', isFreePreview: true },
        ]
      }
    ]
  },
  {
    title: 'Mobile App Dev with React Native',
    slug: 'mobile-react-native',
    category: 'mobile-app',
    difficultyLevel: 'intermediate',
    price: 6000,
    isFeatured: true,
    shortDescription: 'Build cross-platform iOS and Android applications with React Native and Expo.',
    description: { root: { type: 'root', format: '', indent: 0, version: 1, children: [{ type: 'paragraph', format: '', indent: 0, version: 1, children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: 'Detailed description here.', type: 'text', version: 1 }] }] } },
    totalDuration: '38 hours',
    instructor: { name: 'Lisa Ray', title: 'Mobile Developer' },
    phases: [
      {
        phaseTitle: 'React Native Basics',
        lessons: [
          { title: 'Setting up Expo', videoUrl: 'https://youtube.com/watch?v=dQw4w9WgXcQ', duration: '20:00', isFreePreview: true },
        ]
      }
    ]
  }
]

export async function GET() {
  try {
    const payload = await getPayload({ config: configPromise })

    // Delete existing
    await payload.delete({ collection: 'courses', where: { id: { exists: true } } })

    for (const course of dummyCourses) {
      await payload.create({
        collection: 'courses',
        data: course as any,
      })
    }

    return NextResponse.json({ message: 'Seed successful! Added 6 courses.' })
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
