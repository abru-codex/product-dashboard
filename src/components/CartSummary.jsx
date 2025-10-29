import CartItem from './CartItem';

export default function CartSummary({ cart, onIncrease, onDecrease, onRemove, isOpen, onClose }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = subtotal < 500 ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Cart content component (reused for both desktop and mobile)
  const CartContent = () => (
    <>
      {cart.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal:</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount (10%):</span>
                <span className="font-medium">-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {subtotal < 500 && (
              <p className="text-xs text-gray-500 mt-2">
                10% discount applied for orders under $500
              </p>
            )}
          </div>
        </>
      )}
    </>
  );

  // If isOpen is not provided, render as desktop sticky panel
  if (isOpen === undefined) {
    return (
      <div className="bg-white border border-gray-200 p-4 sticky top-20">
        <h2 className="text-base font-medium text-gray-700 mb-4">
          Cart ({totalItems})
        </h2>
        <CartContent />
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
        className={`lg:hidden fixed top-0 right-0 h-full w-4/5 max-w-xs bg-white z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 className="text-base font-medium text-gray-700">
            Cart ({totalItems})
          </h2>
        </div>
        <div className="p-4">
          <CartContent />
        </div>
      </div>
    </>
  );
}
