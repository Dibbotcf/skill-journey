import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'transactionId',
    defaultColumns: ['user', 'course', 'status', 'paymentMethod', 'amount', 'createdAt'],
    description: 'Manual payment purchase requests — approve or reject to grant/deny course access',
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { user: { equals: user.id } }
    },
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => user?.role === 'admin',
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  hooks: {
    afterChange: [
      async ({ doc, previousDoc, operation, req }) => {
        // When order is approved → add course to user's purchasedCourses
        if (
          operation === 'update' &&
          doc.status === 'approved' &&
          previousDoc?.status !== 'approved'
        ) {
          try {
            const user = await req.payload.findByID({
              collection: 'users',
              id: doc.user,
              depth: 0,
            })
            
            const existingCourses = (user.purchasedCourses as string[]) || []
            const courseId = typeof doc.course === 'object' ? doc.course.id : doc.course
            
            if (!existingCourses.includes(courseId)) {
              await req.payload.update({
                collection: 'users',
                id: doc.user,
                data: {
                  purchasedCourses: [...existingCourses, courseId],
                },
              })
            }

            // Increment enrolled count
            const course = await req.payload.findByID({
              collection: 'courses',
              id: courseId,
              depth: 0,
            })
            await req.payload.update({
              collection: 'courses',
              id: courseId,
              data: {
                enrolledCount: ((course.enrolledCount as number) || 0) + 1,
              },
            })

            // Create notification for user
            await req.payload.create({
              collection: 'notifications',
              data: {
                type: 'order_approved',
                user: doc.user,
                order: doc.id,
                message: `🎉 Your payment for "${typeof doc.course === 'object' ? doc.course.title : 'course'}" has been approved! You can now access your course.`,
                isRead: false,
              },
            })
          } catch (err) {
            console.error('Order approval hook error:', err)
          }
        }

        // When order is rejected → create notification
        if (
          operation === 'update' &&
          doc.status === 'rejected' &&
          previousDoc?.status !== 'rejected'
        ) {
          try {
            await req.payload.create({
              collection: 'notifications',
              data: {
                type: 'order_rejected',
                user: doc.user,
                order: doc.id,
                message: `❌ Your payment for "${typeof doc.course === 'object' ? doc.course.title : 'course'}" was not verified. Reason: ${doc.adminNote || 'Contact support for details.'}`,
                isRead: false,
              },
            })
          } catch (err) {
            console.error('Order rejection hook error:', err)
          }
        }
      },
    ],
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
      name: 'amount',
      type: 'number',
      required: true,
      admin: { description: 'Amount paid in BDT' },
    },
    {
      name: 'paymentMethod',
      type: 'select',
      required: true,
      options: [
        { label: 'bKash', value: 'bkash' },
        { label: 'Nagad', value: 'nagad' },
        { label: 'Rocket', value: 'rocket' },
        { label: 'Bank Transfer', value: 'bank' },
      ],
    },
    {
      name: 'transactionId',
      type: 'text',
      required: true,
      admin: { description: 'Transaction/reference ID from payment' },
    },
    {
      name: 'phoneNumber',
      type: 'text',
      required: true,
      admin: { description: 'Phone number used for payment' },
    },
    {
      name: 'proofImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Screenshot of payment (optional)' },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      options: [
        { label: '🟡 Pending', value: 'pending' },
        { label: '🟢 Approved', value: 'approved' },
        { label: '🔴 Rejected', value: 'rejected' },
      ],
      admin: {
        description: 'Change to Approved to unlock course access for the student',
      },
    },
    {
      name: 'adminNote',
      type: 'textarea',
      admin: {
        description: 'Internal note (shown to student on rejection)',
        condition: (data) => data.status === 'rejected',
      },
    },
  ],
  timestamps: true,
}
