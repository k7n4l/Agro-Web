import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  // ✅ EMPTY CART
  if (cartItems.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500 text-lg">
        Your cart is empty
      </div>
    );
  }

  return (
    <div className="px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* LEFT – CART ITEMS */}
      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold mb-6">
          Shopping Cart
        </h1>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex gap-6 border-b py-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-medium mb-1">
                {item.name}
              </h2>

              <p className="text-sm text-gray-500 mb-2">
                In Stock
              </p>

              {/* QUANTITY */}
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="border px-3 rounded"
                >
                  −
                </button>

                <span className="font-semibold">
                  {item.qty}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="border px-3 rounded"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-sm text-blue-600 hover:underline"
              >
                Remove
              </button>
            </div>

            <div className="font-bold text-lg">
              ₹{item.price * item.qty}
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT – PRICE SUMMARY */}
      <div className="border rounded-lg p-6 h-fit">
        <h2 className="text-lg font-semibold mb-4">
          Price Details
        </h2>

        <div className="flex justify-between mb-2">
          <span>Total Items</span>
          <span>{cartItems.length}</span>
        </div>

        <div className="flex justify-between mb-4">
          <span>Total Price</span>
          <span className="font-bold">
            ₹{totalPrice}
          </span>
         </div>

         <button
         onClick={() => navigate("/checkout")}
         className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded"
         >
          Proceed to Checkout
         </button>

      </div>
    </div>
  );
}
