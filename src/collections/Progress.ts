import type { CollectionConfig } from 'payload'

export const Progress: CollectionConfig = {
  slug: 'progress',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['user', 'course', 'completedLessons', 'percentage', 'updatedAt'],
    description: 'Student progress tracking per course',
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { user: { equals: user.id } }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { user: { equals: user.id } }
    },
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'course',
      type: 'relationship',
      relationTo: 'courses',
      required: true,
    },
    {
      name: 'completedLessons',
      type: 'array',
      admin: { description: 'Array of completed lesson IDs' },
      fields: [
        {
          name: 'lessonId',
          type: 'text',
          required: true,
        },
        {
          name: 'completedAt',
          type: 'date',
        },
      ],
    },
    {
      name: 'percentage',
      type: 'number',
      defaultValue: 0,
      min: 0,
      max: 100,
    },
    {
      name: 'isCompleted',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'certificateIssued',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'lastAccessedLesson',
      type: 'text',
    },
  ],
  timestamps: true,
}
