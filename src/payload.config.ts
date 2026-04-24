import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { en } from 'payload/i18n/en'
import path from 'path'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Courses } from './collections/Courses'
import { Orders } from './collections/Orders'
import { Media } from './collections/Media'
import { Notifications } from './collections/Notifications'
import { Progress } from './collections/Progress'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— Skill Journey Admin',
      favicon: '/favicon.ico',
    },
    css: path.resolve(dirname, './app/(payload)/custom.css'),
  },
  collections: [Users, Courses, Orders, Media, Notifications, Progress],
  editor: lexicalEditor({}),
  i18n: {
    supportedLanguages: { en },
  },
  secret: process.env.PAYLOAD_SECRET || 'default-secret-change-me',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./payload.db',
    },
  }),
  email: nodemailerAdapter({
    defaultFromAddress: process.env.SMTP_FROM || 'noreply@skilljourneybd.com',
    defaultFromName: 'Skill Journey',
    transportOptions: {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    },
  }),
  upload: {
    limits: {
      fileSize: 50000000, // 50MB
    },
  },
  cors: [
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ],
  csrf: [
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ],
})
