import { getPayload } from 'payload'
import configPromise from '../payload.config'

import bcrypt from 'bcryptjs'

// Demo data for 8 categories
const demoCourses = [
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    category: 'fullstack-web',
    difficultyLevel: 'beginner',
    price: 6500,
    discountPrice: 4500,
    badge: 'best-deal',
    isFeatured: true,
    shortDescription: 'Master MERN stack from scratch. Build 5 real-world projects including a social network and e-commerce platform.',
    description: [{ children: [{ text: 'Comprehensive MERN stack bootcamp focusing on modern React, Next.js, Node.js and MongoDB. By the end of this course, you will be able to build complex full-stack applications from scratch and deploy them to production.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    totalDuration: '48 hours',
    rating: 4.9,
    enrolledCount: 1250,
  },
  {
    title: 'SaaS Architecture & Microservices',
    category: 'saas',
    difficultyLevel: 'advanced',
    price: 8000,
    badge: 'hot',
    isFeatured: true,
    shortDescription: 'Learn to design scalable SaaS applications with multi-tenant architecture, Stripe billing, and AWS microservices.',
    description: [{ children: [{ text: 'Advanced architecture course for building B2B SaaS products.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    totalDuration: '32 hours',
    rating: 4.8,
    enrolledCount: 450,
  },
  {
    title: 'Modern UI/UX Design with Figma',
    category: 'ui-ux',
    difficultyLevel: 'beginner',
    price: 4000,
    discountPrice: 2500,
    badge: 'new',
    isFeatured: true,
    shortDescription: 'Design beautiful, accessible interfaces. From wireframes to high-fidelity prototypes and design systems.',
    description: [{ children: [{ text: 'Master Figma and UI/UX principles.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    totalDuration: '24 hours',
    rating: 4.7,
    enrolledCount: 890,
  },
  {
    title: 'Data Analytics for Business Decisions',
    category: 'data-analytics',
    difficultyLevel: 'intermediate',
    price: 5000,
    isFeatured: false,
    shortDescription: 'Learn Python, Pandas, SQL, and Tableau to extract meaningful insights from raw data.',
    description: [{ children: [{ text: 'Data analysis and visualization.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    totalDuration: '36 hours',
    rating: 4.6,
    enrolledCount: 620,
  },
  {
    title: 'Advanced SEO & Digital Marketing Strategy',
    category: 'seo-marketing',
    difficultyLevel: 'intermediate',
    price: 3500,
    badge: 'featured',
    isFeatured: true,
    shortDescription: 'Dominate Google rankings and run profitable ad campaigns. Complete guide to modern growth marketing.',
    description: [{ children: [{ text: 'SEO and Marketing strategies.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&q=80&w=800',
    totalDuration: '20 hours',
    rating: 4.8,
    enrolledCount: 1100,
  },
  {
    title: 'Flutter & Firebase App Development',
    category: 'mobile-app',
    difficultyLevel: 'beginner',
    price: 5500,
    discountPrice: 4000,
    isFeatured: false,
    shortDescription: 'Build cross-platform iOS and Android apps with a single codebase using Google\'s Flutter UI toolkit.',
    description: [{ children: [{ text: 'Mobile app development with Flutter.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    totalDuration: '40 hours',
    rating: 4.9,
    enrolledCount: 750,
  },
  {
    title: 'Backend Systems Engineering (Go & PostgreSQL)',
    category: 'database-backend',
    difficultyLevel: 'advanced',
    price: 6000,
    isFeatured: false,
    shortDescription: 'Build high-performance, concurrent backend APIs and robust database schemas.',
    description: [{ children: [{ text: 'Backend engineering with Golang.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1607799279861-4dddf8473d71?auto=format&fit=crop&q=80&w=800',
    totalDuration: '30 hours',
    rating: 4.8,
    enrolledCount: 340,
  },
  {
    title: 'Software Engineering Fundamentals',
    category: 'software-engineering',
    difficultyLevel: 'beginner',
    price: 3000,
    discountPrice: 1500,
    badge: 'best-deal',
    isFeatured: true,
    shortDescription: 'DSA, Design Patterns, Git, and Agile. Everything you need to know before your first software developer job.',
    description: [{ children: [{ text: 'Core CS and SE fundamentals.' }] }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800',
    totalDuration: '28 hours',
    rating: 4.9,
    enrolledCount: 2100,
  }
]

async function seed() {
  console.log('🌱 Starting database seed...')
  
  // Ensure we can connect by relying on Payload's init
  const payload = await getPayload({ config: configPromise })

  // 1. Create Admin
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@skilljourneybd.com'
  const adminExists = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
  })

  if (adminExists.totalDocs === 0) {
    console.log(`👤 Creating admin user: ${adminEmail}`)
    await payload.create({
      collection: 'users',
      data: {
        name: 'Super Admin',
        email: adminEmail,
        password: process.env.SEED_ADMIN_PASSWORD || 'Admin@SkillJourney2025',
        role: 'admin',
        phone: '01700000000',
      },
    })
  } else {
    console.log(`✅ Admin user already exists.`)
  }

  // 2. Check if courses exist
  const existingCourses = await payload.find({ collection: 'courses', limit: 1 })
  
  if (existingCourses.totalDocs > 0) {
    console.log(`✅ Courses already seeded. Exiting.`)
    process.exit(0)
  }

  console.log(`📚 Seeding ${demoCourses.length} courses...`)

  // 3. Create placeholder media image for thumbnails
  console.log('🖼️ Creating placeholder media...')
  const media = await payload.create({
    collection: 'media',
    data: { alt: 'Placeholder Thumbnail' },
    // Mocking file upload is tricky in a raw script without an actual file, 
    // so we'll just create the record and in the frontend we'll use a fallback if the URL is broken.
    // For a real seed with cloudinary, you'd fetch the buffer and pass it as file.
  })

  // 4. Create courses
  for (const courseData of demoCourses) {
    // Generate dummy phases and lessons
    const phases = [
      {
        phaseTitle: 'Fundamentals & Setup',
        phaseDescription: 'Getting started and setting up your environment.',
        lessons: [
          { title: 'Introduction to the Course', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '12:45', isFreePreview: true },
          { title: 'Environment Setup', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '25:10' },
          { title: 'Core Concepts', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '45:00', assignment: 'Set up your dev environment and push to GitHub.' },
        ]
      },
      {
        phaseTitle: 'Deep Dive',
        phaseDescription: 'Mastering the advanced concepts.',
        lessons: [
          { title: 'Advanced Patterns', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '55:20' },
          { title: 'State Management', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '34:15' },
        ]
      },
      {
        phaseTitle: 'Final Project',
        phaseDescription: 'Building a production-ready application.',
        lessons: [
          { title: 'Project Architecture', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '40:00' },
          { title: 'Deployment & CI/CD', videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', duration: '30:45' },
        ]
      }
    ]

    await payload.create({
      collection: 'courses',
      data: {
        title: courseData.title,
        slug: courseData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: courseData.category as any,
        difficultyLevel: courseData.difficultyLevel as any,
        price: courseData.price,
        discountPrice: courseData.discountPrice,
        badge: courseData.badge as any,
        isFeatured: courseData.isFeatured,
        shortDescription: courseData.shortDescription,
        description: courseData.description,
        thumbnail: media.id,
        // Hack to store external url in our db for the demo
        previewVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        totalDuration: courseData.totalDuration,
        rating: courseData.rating,
        enrolledCount: courseData.enrolledCount,
        instructor: {
          name: 'Dibbo Dutta',
          title: 'Senior Software Engineer',
          bio: 'Tech lead with 10+ years of experience building scalable systems.',
        },
        phases,
      } as any,
    })
    console.log(`  ➕ Created course: ${courseData.title}`)
  }

  console.log('🎉 Seed complete!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error seeding data:', err)
  process.exit(1)
})
