import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CURRICULUM } from '../modules/index.js'

function buildSearchIndex() {
  const items = []
  for (const mod of CURRICULUM) {
    items.push({ type: 'module', title: mod.title, description: mod.description, icon: mod.icon, href: `/modules/${mod.id}` })
    for (const ch of mod.chapters || []) {
      items.push({ type: 'chapter', title: ch.title, description: ch.description, icon: mod.icon, href: `/modules/${mod.id}/${ch.id}`, parent: mod.title })
      for (const l of ch.lessons || []) {
        items.push({ type: 'lesson', title: l.title, description: l.description, icon: mod.icon, href: `/modules/${mod.id}/${ch.id}/${l.id}`, parent: `${mod.title} > ${ch.title}` })
      }
    }
  }
  return items
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const index = useMemo(buildSearchIndex, [])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return index.filter((item) =>
      item.title.toLowerCase().includes(q) || item.description?.toLowerCase().includes(q)
    ).slice(0, 30)
  }, [query, index])

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">Search</h1>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search modules, chapters, and lessons..."
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder-gray-400 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
          autoFocus
        />
        {query.trim() && (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">{results.length} result{results.length !== 1 ? 's' : ''}</p>
        )}
        <div className="mt-4 space-y-2">
          {results.map((item, i) => (
            <Link key={i} to={item.href} className="block rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-emerald-300 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-700">
              <div className="flex items-center gap-2">
                <span className="text-lg" aria-hidden="true">{item.icon}</span>
                <span className="font-medium text-gray-900 dark:text-gray-100">{item.title}</span>
                <span className="ml-auto rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400 capitalize">{item.type}</span>
              </div>
              {item.parent && <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">{item.parent}</p>}
              {item.description && <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{item.description}</p>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
