export default function CategoryFilter({ categories, activeCategory, onChange }) {
  const options = ['All', ...categories]

  return (
    <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter products by category">
      {options.map((option) => {
        const isActive = activeCategory === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={`min-h-11 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              isActive
                ? 'border-cocoa bg-cocoa text-cream shadow-card'
                : 'border-cocoa/12 bg-white/70 text-cocoa/70 hover:border-chocolate hover:text-cocoa'
            }`}
          >
            {option === 'All' ? 'All Treats' : option}
          </button>
        )
      })}
    </div>
  )
}
