import { handleRequest } from '@payloadcms/next/utilities'
import configPromise from '@payload-config'
import { NextRequest } from 'next/server'

const handler = (request: NextRequest) =>
  handleRequest({
    config: configPromise,
    request,
    params: { segments: [] },
  })

export const GET = handler
export const POST = handler
export const DELETE = handler
export const PATCH = handler
export const PUT = handler
