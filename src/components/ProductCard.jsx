import { useNavigate } from "react-router-dom"; 
import { useCart } from "../context/CartContext"; 
 
export default function ProductCard({ product }) { 
  const navigate = useNavigate(); 
  const { addToCart } = useCart(); 
 
 return ( 
    <div className="bg-white border rounded-xl p-4 h-full flex flex-col
      transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="h-40 flex items-center justify-center overflow-hidden mb-4">
        <img
        src={product.image}
        alt={product.name}
        className="max-h-full max-w-full object-contain"

        onClick={() => navigate(`/product/${product.id}`)} 
      /> 
       </div>
      {/* Product Name */} 
      <h2 
        className="text-sm font-medium mb-1 cursor-pointer hover:text-blue-600" 
        onClick={() => navigate(`/product/${product.id}`)} 
      > 
        {product.name} 
      </h2> 
 
      {/* Rating */} 
      <div className="text-yellow-500 text-sm mb-1"> 
        
⭐
 {product.rating} / 5 
      </div> 
 
      {/* Price */} 
      <p className="text-lg font-bold text-gray-900 mb-4"> 
        ₹{product.price} 
      </p> 
 
      {/* Buttons */} 
      <div className="mt-auto flex gap-2"> 
        <button 
          onClick={() => addToCart(product)} 
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black text-sm font-semibold 
py-2 rounded" 
        > 
          Add to Cart 
        </button> 
 
        <button 
          onClick={() => navigate(`/product/${product.id}`)} 
          className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold 
py-2 rounded" 
        > 
          Buy Now 
        </button> 
      </div> 
    </div> 
  ); 
}
