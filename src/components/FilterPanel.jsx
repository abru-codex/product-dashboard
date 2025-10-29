export default function FilterPanel({ categories, selectedCategory, onCategoryClick, isOpen, onClose }) {
  // If isOpen and onClose are not provided, render as desktop sticky panel
  if (isOpen === undefined) {
    return (
      <div className="bg-white border border-gray-200 p-4 sticky top-20">
        <h2 className="text-base font-medium text-gray-700 mb-3">Categories</h2>
        <div className="space-y-1.5">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryClick(category)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-[rgb(59,142,185)] text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-[rgb(59,142,185)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Mobile drawer mode
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer Panel */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-4/5 max-w-xs bg-white z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-base font-medium text-gray-700">Categories</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close filters"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4">
          <div className="space-y-1.5">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => onCategoryClick(category)}
                className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                  selectedCategory === category
                    ? 'bg-[rgb(59,142,185)] text-white'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-[rgb(59,142,185)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
