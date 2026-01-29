import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        Your cart is empty
      </div>
    );
  }

  const placeOrder = () => {
    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="px-6 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* LEFT – ADDRESS */}
      <div className="border rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Delivery Address</h2>

        <div className="grid gap-3">
          <input className="border p-2 rounded" placeholder="Full Name" />
          <input className="border p-2 rounded" placeholder="Mobile Number" />
          <input className="border p-2 rounded" placeholder="Pincode" />
          <input className="border p-2 rounded" placeholder="City" />
          <input className="border p-2 rounded" placeholder="State" />
          <textarea
            className="border p-2 rounded"
            placeholder="Full Address"
          />
        </div>
      </div>

      {/* RIGHT – ORDER SUMMARY */}
      <div className="border rounded-lg p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between mb-2 text-sm"
          >
            <span>
              {item.name} × {item.qty}
            </span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <hr className="my-4" />

        <div className="flex justify-between font-bold text-lg mb-4">
          <span>Total</span>
          <span>₹{totalPrice}</span>
        </div>

        <button
          onClick={placeOrder}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded"
        >
          Place Order
        </button>
      </div>
    </div>
  );
}
