'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

interface VideoPlayerProps {
  url: string
  title?: string
}

export default function VideoPlayer({ url, title = 'Course Video' }: VideoPlayerProps) {
  const [isLoading, setIsLoading] = useState(true)

  // Basic utility to extract YouTube video ID
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const videoId = getYoutubeId(url)

  if (!url) {
    return (
      <div className="w-full aspect-video bg-surface-elevated rounded-2xl border border-border flex items-center justify-center">
        <span className="text-text-muted text-sm">No video available</span>
      </div>
    )
  }

  // YouTube Embed
  if (videoId) {
    return (
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-surface border border-border shadow-card">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface z-10">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
          </div>
        )}
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
          className="w-full h-full border-0"
        />
      </div>
    )
  }

  // HTML5 Native Player fallback (for Cloudinary/direct links)
  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-border shadow-card">
      <video
        controls
        controlsList="nodownload"
        className="w-full h-full object-contain"
        poster="/images/player-poster.jpg"
      >
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}
