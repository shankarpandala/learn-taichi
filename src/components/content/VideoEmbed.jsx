import { useState } from 'react'

/**
 * Lazy-loading YouTube embed with privacy-enhanced mode.
 * Shows a thumbnail with play button; loads iframe only on click.
 */
export default function VideoEmbed({ videoId, title = 'Video', playlistId }) {
  const [loaded, setLoaded] = useState(false)

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
  const embedUrl = playlistId
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&autoplay=1`
    : `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`

  return (
    <div className="my-6">
      {title && <p className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>}
      <div className="video-container rounded-xl border border-gray-200 dark:border-gray-700 bg-black">
        {loaded ? (
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center group cursor-pointer"
            aria-label={`Play ${title}`}
          >
            <img
              src={thumbnailUrl}
              alt={`Thumbnail for ${title}`}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg group-hover:bg-red-700 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}
