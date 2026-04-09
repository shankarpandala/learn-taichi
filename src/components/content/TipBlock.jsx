const VARIANTS = {
  tip: {
    border: 'border-emerald-300 dark:border-emerald-700',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    icon: '💡',
    label: 'Tip',
    labelColor: 'text-emerald-700 dark:text-emerald-300',
  },
  warning: {
    border: 'border-amber-300 dark:border-amber-700',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    icon: '⚠️',
    label: 'Common Mistake',
    labelColor: 'text-amber-700 dark:text-amber-300',
  },
  note: {
    border: 'border-blue-300 dark:border-blue-700',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    icon: '📝',
    label: 'Note',
    labelColor: 'text-blue-700 dark:text-blue-300',
  },
  safety: {
    border: 'border-red-300 dark:border-red-700',
    bg: 'bg-red-50 dark:bg-red-900/20',
    icon: '🛑',
    label: 'Safety',
    labelColor: 'text-red-700 dark:text-red-300',
  },
}

export default function TipBlock({ variant = 'tip', title, children }) {
  const v = VARIANTS[variant] || VARIANTS.tip
  return (
    <div className={`my-6 rounded-xl border-l-4 ${v.border} ${v.bg} p-4`}>
      <p className={`text-sm font-semibold ${v.labelColor} mb-1`}>
        <span aria-hidden="true">{v.icon} </span>{title || v.label}
      </p>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  )
}
