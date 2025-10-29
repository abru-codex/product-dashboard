import { useState, useEffect } from 'react';
import productsData from './sample-data/products.json';
import TopNavBar from './components/TopNavBar';
import Sidebar from './components/Sidebar';
import FilterPanel from './components/FilterPanel';
import CartSummary from './components/CartSummary';

export default function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setProducts(productsData);
    setFilteredProducts(productsData);

    const uniqueCategories = [...new Set(productsData.map(p => p.category))];
    setCategories(['All', ...uniqueCategories]);
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
      setFilterOpen(false); // Close filter panel on mobile after selection
    }
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleFilterToggle = () => {
    setFilterOpen(!filterOpen);
  };

  const handleCartToggle = () => {
    setCartOpen(!cartOpen);
  };

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleIncreaseQuantity = (productId) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  const handleDecreaseQuantity = (productId) => {
    const item = cart.find(item => item.id === productId);
    if (item.quantity === 1) {
      handleRemoveFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ));
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavBar onMenuToggle={handleMenuToggle} />

      <Sidebar isOpen={sidebarOpen} />

      <div className="pt-16 lg:pl-64">
        <div className="p-4 lg:p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Products Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Browse and shop from our collection
              {selectedCategory !== 'All' && ` - ${selectedCategory}`}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="hidden lg:block lg:col-span-2">
              <FilterPanel
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryClick={handleCategoryClick}
              />
            </div>

            {/* Mobile Filter Drawer */}
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryClick={handleCategoryClick}
              isOpen={filterOpen}
              onClose={() => setFilterOpen(false)}
            />

            <div className="lg:col-span-7">
              <div className="bg-white border border-gray-200 p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="bg-white border border-gray-200 p-4 hover:border-[rgb(59,142,185)] transition-colors">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-40 object-cover mb-3"
                      />
                      <h3 className="font-medium text-gray-800 text-sm mb-1">{product.name}</h3>
                      <p className="text-base font-medium text-[rgb(59,142,185)] mb-3">${product.price}</p>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-full bg-[rgb(59,142,185)] text-white py-2 text-sm hover:bg-[rgb(49,132,175)] transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
                {filteredProducts.length === 0 && (
                  <p className="text-center text-gray-500 text-sm py-8">No products found</p>
                )}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-3">
              <CartSummary
                cart={cart}
                onIncrease={handleIncreaseQuantity}
                onDecrease={handleDecreaseQuantity}
                onRemove={handleRemoveFromCart}
              />
            </div>

            {/* Mobile Cart Drawer */}
            <CartSummary
              cart={cart}
              onIncrease={handleIncreaseQuantity}
              onDecrease={handleDecreaseQuantity}
              onRemove={handleRemoveFromCart}
              isOpen={cartOpen}
              onClose={() => setCartOpen(false)}
            />
          </div>
        </div>
      </div>

      {/* Floating Action Buttons - Mobile Only */}
      <button
        onClick={handleFilterToggle}
        className="lg:hidden fixed bottom-4 left-4 w-14 h-14 bg-[rgb(59,142,185)] text-white rounded-full shadow-lg hover:bg-[rgb(49,132,175)] transition-colors flex items-center justify-center z-30"
        aria-label="Toggle filters"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      </button>

      <button
        onClick={handleCartToggle}
        className="lg:hidden fixed bottom-4 right-4 w-14 h-14 bg-[rgb(59,142,185)] text-white rounded-full shadow-lg hover:bg-[rgb(49,132,175)] transition-colors flex items-center justify-center z-30"
        aria-label="Toggle cart"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cart.length}
          </span>
        )}
      </button>
    </div>
  );
}
