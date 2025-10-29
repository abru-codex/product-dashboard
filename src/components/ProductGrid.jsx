import ProductCard from './ProductCard';

export default function ProductGrid({ products, selectedCategory, onAddToCart }) {
  return (
    <main className="lg:col-span-7">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Products {selectedCategory !== 'All' && `- ${selectedCategory}`}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
        {products.length === 0 && (
          <p className="text-center text-gray-500 py-8">No products found</p>
        )}
      </div>
    </main>
  );
}
