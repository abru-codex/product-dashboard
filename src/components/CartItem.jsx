export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="border rounded-lg p-3">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-medium text-gray-800 text-sm flex-1">
          {item.name}
        </h3>
        <button
          onClick={() => onRemove(item.id)}
          className="text-red-500 hover:text-red-700 ml-2"
          title="Remove"
        >
          ✕
        </button>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onDecrease(item.id)}
            className="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded flex items-center justify-center"
          >
            −
          </button>
          <span className="w-8 text-center font-medium">{item.quantity}</span>
          <button
            onClick={() => onIncrease(item.id)}
            className="w-7 h-7 bg-gray-200 hover:bg-gray-300 rounded flex items-center justify-center"
          >
            +
          </button>
        </div>
        <span className="font-semibold text-gray-800">
          ${item.price * item.quantity}
        </span>
      </div>
    </div>
  );
}
