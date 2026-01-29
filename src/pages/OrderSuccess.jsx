import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      
      <div className="text-green-600 text-6xl mb-4">✔</div>

      <h1 className="text-3xl font-bold mb-2">
        Order Placed Successfully!
      </h1>

      <p className="text-gray-600 mb-6">
        Thank you for shopping with AgroStar 🌱  
        Your order will be delivered soon.
      </p>

      <button
        onClick={() => navigate("/")}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded font-semibold"
      >
        Continue Shopping
      </button>
    </div>
  );
}
