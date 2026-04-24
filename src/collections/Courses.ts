import type { CollectionConfig } from 'payload'

export const Courses: CollectionConfig = {
  slug: 'courses',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'price', 'isFeatured', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) => user?.role === 'admin',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'URL-friendly identifier (auto-generated from title)' },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Full-Stack Web Development', value: 'fullstack-web' },
        { label: 'SaaS Product Development', value: 'saas' },
        { label: 'SEO & Digital Marketing', value: 'seo-marketing' },
        { label: 'UI/UX Design', value: 'ui-ux' },
        { label: 'Mobile App Development', value: 'mobile-app' },
        { label: 'Software Engineering Fundamentals', value: 'software-engineering' },
        { label: 'Database & Backend Systems', value: 'database-backend' },
        { label: 'Data Analytics & Visualization', value: 'data-analytics' },
      ],
    },
    {
      name: 'difficultyLevel',
      type: 'select',
      required: true,
      defaultValue: 'beginner',
      options: [
        { label: 'Beginner', value: 'beginner' },
        { label: 'Intermediate', value: 'intermediate' },
        { label: 'Advanced', value: 'advanced' },
      ],
    },
    {
      name: 'price',
      type: 'number',
      required: true,
      min: 0,
      admin: { description: 'Price in BDT (৳)' },
    },
    {
      name: 'discountPrice',
      type: 'number',
      min: 0,
      admin: { description: 'Sale price in BDT (leave empty for no discount)' },
    },
    {
      name: 'discountEndsAt',
      type: 'date',
      admin: {
        description: 'Discount expiry date',
        condition: (data) => Boolean(data.discountPrice),
      },
    },
    {
      name: 'badge',
      type: 'select',
      options: [
        { label: '🔥 Best Deal', value: 'best-deal' },
        { label: '⚡ Hot', value: 'hot' },
        { label: '🆕 New', value: 'new' },
        { label: '⭐ Featured', value: 'featured' },
      ],
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show on homepage featured section' },
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      admin: { description: 'Brief description shown on course cards (max 200 chars)' },
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'whatYoullLearn',
      type: 'array',
      admin: { description: 'List of learning outcomes' },
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'previewVideoUrl',
      type: 'text',
      admin: { description: 'YouTube or Vimeo embed URL for course preview' },
    },
    {
      name: 'totalDuration',
      type: 'text',
      admin: { description: 'e.g. "42 hours", "8 weeks"' },
    },
    {
      name: 'totalLessons',
      type: 'number',
      admin: { readOnly: true },
    },
    {
      name: 'enrolledCount',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'rating',
      type: 'number',
      defaultValue: 4.8,
      min: 0,
      max: 5,
    },
    {
      name: 'instructor',
      type: 'group',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'bio', type: 'textarea' },
        { name: 'photo', type: 'upload', relationTo: 'media' },
        { name: 'title', type: 'text', admin: { description: 'e.g. "Senior Software Engineer"' } },
      ],
    },
    {
      name: 'phases',
      type: 'array',
      admin: { description: 'Course divided into phases/modules' },
      fields: [
        {
          name: 'phaseTitle',
          type: 'text',
          required: true,
        },
        {
          name: 'phaseDescription',
          type: 'textarea',
        },
        {
          name: 'lessons',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'videoUrl', type: 'text', admin: { description: 'YouTube embed URL' } },
            { name: 'duration', type: 'text', admin: { description: 'e.g. "12:35"' } },
            { name: 'notes', type: 'richText' },
            { name: 'assignment', type: 'textarea' },
            {
              name: 'resources',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'file', type: 'upload', relationTo: 'media' },
                { name: 'url', type: 'text' },
              ],
            },
            {
              name: 'isFreePreview',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Available without purchase' },
            },
          ],
        },
      ],
    },
    {
      name: 'projects',
      type: 'array',
      admin: { description: 'Real-world projects in this course' },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'tags', type: 'text', admin: { description: 'Comma-separated tech tags' } },
      ],
    },
    {
      name: 'requirements',
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
    {
      name: 'targetAudience',
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true }],
    },
  ],
  timestamps: true,
}
