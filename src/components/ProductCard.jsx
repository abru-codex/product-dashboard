export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white border border-gray-200 rounded p-4 hover:border-[rgb(59,142,185)] transition-colors">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="font-medium text-gray-800 text-sm mb-1">{product.name}</h3>
      <p className="text-base font-medium text-[rgb(59,142,185)] mb-3">${product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="w-full bg-[rgb(59,142,185)] text-white py-2 rounded text-sm hover:bg-[rgb(49,132,175)] transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}
