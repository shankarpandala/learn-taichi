/**
 * Displays a Tai Chi pose/stance with Chinese name, pinyin, and description.
 * Uses an SVG silhouette placeholder since we can't bundle real photos.
 */
export default function PoseCard({ chinese, pinyin, english, description, imageUrl }) {
  return (
    <div className="pose-card p-4 flex flex-col gap-3">
      {imageUrl && (
        <img src={imageUrl} alt={english} className="w-full h-48 object-cover rounded-lg" loading="lazy" />
      )}
      <div>
        <p className="text-2xl font-chinese text-emerald-700 dark:text-emerald-300">{chinese}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 italic">{pinyin}</p>
        <p className="text-base font-semibold text-gray-900 dark:text-gray-100 mt-1">{english}</p>
      </div>
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{description}</p>
      )}
    </div>
  )
}
