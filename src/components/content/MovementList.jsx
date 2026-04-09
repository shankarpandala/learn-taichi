/**
 * Numbered list of movements with Chinese, pinyin, and English names.
 * Used in form teaching lessons (24-form, 48-form, 108-form).
 */
export default function MovementList({ movements, startNumber = 1 }) {
  if (!movements || movements.length === 0) return null

  return (
    <div className="my-6 space-y-2">
      {movements.map((m, i) => (
        <div key={i} className="flex items-start gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 transition-colors hover:border-emerald-300 dark:hover:border-emerald-700">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
            {startNumber + i}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 dark:text-gray-100">{m.english}</p>
            <p className="text-sm">
              <span className="font-chinese text-emerald-700 dark:text-emerald-300">{m.chinese}</span>
              {m.pinyin && <span className="ml-2 text-gray-500 dark:text-gray-400 italic">{m.pinyin}</span>}
            </p>
            {m.description && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{m.description}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
