/**
 * Renders a table of Chinese terms with pinyin and English translations.
 * Used for vocabulary/terminology sections.
 */
export default function ChineseTermBlock({ terms, title }) {
  if (!terms || terms.length === 0) return null

  return (
    <div className="my-6">
      {title && <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">{title}</h4>}
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/60">
              <th className="px-4 py-2.5 text-left font-medium text-gray-600 dark:text-gray-400">Chinese</th>
              <th className="px-4 py-2.5 text-left font-medium text-gray-600 dark:text-gray-400">Pinyin</th>
              <th className="px-4 py-2.5 text-left font-medium text-gray-600 dark:text-gray-400">English</th>
              {terms[0]?.extra && <th className="px-4 py-2.5 text-left font-medium text-gray-600 dark:text-gray-400">{terms[0].extraLabel || 'Notes'}</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {terms.map((t, i) => (
              <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors">
                <td className="px-4 py-2.5 font-chinese text-lg text-emerald-700 dark:text-emerald-300">{t.chinese}</td>
                <td className="px-4 py-2.5 text-gray-600 dark:text-gray-400 italic">{t.pinyin}</td>
                <td className="px-4 py-2.5 text-gray-900 dark:text-gray-100 font-medium">{t.english}</td>
                {t.extra && <td className="px-4 py-2.5 text-gray-500 dark:text-gray-400">{t.extra}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
