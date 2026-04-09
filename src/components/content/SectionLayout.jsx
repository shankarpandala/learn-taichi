/**
 * Consistent content wrapper for lesson pages.
 * Applies prose-taichi typography and max-width constraints.
 */
export default function SectionLayout({ children }) {
  return (
    <div className="prose-taichi mx-auto max-w-3xl px-6 py-8">
      {children}
    </div>
  )
}
