import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { FaHeart, FaStar } from "react-icons/fa";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(p => String(p.id) === id);

  const [qty, setQty] = useState(1);
  const [selectedImg, setSelectedImg] = useState(product?.images ? product.images[0] : product?.image);
  const [pincode, setPincode] = useState("");
  const [pinStatus, setPinStatus] = useState("");

  // const [wishlist, setWishlist] = useState(
  //   JSON.parse(localStorage.getItem("wishlist")) || []
  // );

  // if (!product) return <p className="p-6 text-center text-gray-600">Product not found</p>;

  // const toggleWishlist = () => {
  //   const updated = wishlist.includes(product.id)
  //     ? wishlist.filter(i => i !== product.id)
  //     : [...wishlist, product.id];
  //   setWishlist(updated);
  //   localStorage.setItem("wishlist", JSON.stringify(updated));
  // };

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setPinStatus(`✅ Delivery available in 3–5 business days for ${pincode}`);
    } else {
      setPinStatus("❌ Enter a valid 6-digit pincode");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

      {/* ===== IMAGE + GALLERY ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* MAIN IMAGE */}
        <div className="space-y-4">
          <div className="bg-white border p-4 rounded-lg flex justify-center items-center">
            <img
              src={selectedImg}
              alt={product.name}
              className="max-h-[440px] object-contain"
            />
          </div>

          {/* THUMBNAIL GALLERY */}
          {product.images && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  onClick={() => setSelectedImg(img)}
                  className={`h-20 w-20 object-contain border rounded cursor-pointer ${
                    selectedImg === img ? "border-green-600" : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* DETAILS BLOCK */}
        <div className="space-y-4">

          {/* TITLE + WISHLIST */}
          {/* <div className="flex justify-between items-start">
            <h1 className="text-2xl font-semibold text-gray-800">{product.name}</h1>
            <FaHeart
              size={24}
              className={`cursor-pointer transition ${
                wishlist.includes(product.id) ? "text-red-500" : "text-gray-400 hover:text-red-500"
              }`}
              onClick={toggleWishlist}
            />
          </div> */}

          {/* RATING */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded">
              {product.rating} <FaStar size={12} />
            </span>
            <span>({product.reviewsCount || 0} Ratings)</span>
          </div>

          {/* PRICE */}
          <div className="text-3xl font-bold text-green-700 flex items-center gap-3">
            ₹{product.price}
            {product.discount && (
              <span className="text-sm text-red-500 font-semibold">
                {product.discount}% off
              </span>
            )}
          </div>

          {/* DESCRIPTION */}
          <p className="text-gray-700 text-sm leading-relaxed">{product.description}</p>

          {/* DELIVERY CHECK */}
          <div className="border rounded-lg p-4 space-y-2">
            <p className="font-semibold">Check Delivery</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="6-digit pincode"
                className="border px-3 py-2 rounded w-full"
              />
              <button
                onClick={checkDelivery}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Check
              </button>
            </div>
            {pinStatus && <p className="text-sm text-gray-700">{pinStatus}</p>}
          </div>

          {/* OFFERS */}
          <div className="bg-green-50 border-l-4 border-green-600 p-4 text-sm space-y-1">
            <p className="font-semibold">Available Offers</p>
            {product.offers?.map((o, i) => (
              <p key={i}>✔ {o}</p>
            ))}
          </div>

          {/* QUANTITY */}
          <div className="flex items-center gap-4 pt-2">
            <span className="font-medium">Quantity</span>
            <div className="flex items-center border rounded overflow-hidden">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="px-3 py-1 text-lg"
              >−</button>
              <span className="px-4 font-semibold">{qty}</span>
              <button
                onClick={() => setQty(q => q + 1)}
                className="px-3 py-1 text-lg"
              >+</button>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => addToCart(product, qty)}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-lg"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                addToCart(product, qty);
                navigate("/checkout");
              }}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg"
            >
              Buy Now
            </button>
          </div>

        </div>
      </div>

      {/* ===== HIGHLIGHTS ===== */}
      {product.highlights?.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-800">Product Highlights</h2>
          <ul className="list-disc ml-5 text-gray-700 text-sm">
            {product.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ===== SPECIFICATIONS ===== */}
      <div className="border rounded-lg p-4">
        <h2 className="text-xl font-semibold text-gray-800">Specifications</h2>
        <table className="w-full text-sm mt-2 border">
          <tbody>
            <tr>
              <td className="border px-3 py-1 font-medium">Brand</td>
              <td className="border px-3 py-1">{product.brand}</td>
            </tr>
            <tr>
              <td className="border px-3 py-1 font-medium">Category</td>
              <td className="border px-3 py-1 capitalize">{product.category}</td>
            </tr>
            <tr>
              <td className="border px-3 py-1 font-medium">Usage</td>
              <td className="border px-3 py-1">{product.usage || "—"}</td>
            </tr>
            <tr>
              <td className="border px-3 py-1 font-medium">Weight</td>
              <td className="border px-3 py-1">{product.weight || "—"}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ===== RATINGS & REVIEWS ===== */}
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">Ratings & Reviews</h2>
        <p className="text-sm text-gray-600">
          ⭐ {product.rating} out of 5
        </p>
        <p className="text-sm text-gray-500">
          {product.reviewsCount || 0} Reviews
        </p>
      </div>

      {/* ===== QUESTIONS & ANSWERS ===== */}
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">Questions & Answers</h2>
        <p className="text-sm text-gray-600">No questions asked yet.</p>
      </div>

    </div>
  );
}
