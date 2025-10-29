export default function FilterPanel({ categories, selectedCategory, onCategoryClick }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 sticky top-20">
      <h2 className="text-base font-medium text-gray-700 mb-3">Categories</h2>
      <div className="space-y-1.5">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryClick(category)}
            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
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
