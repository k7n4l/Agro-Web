import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

// ================= HOME CATEGORIES =================
const homeCategories = [
  {
    name: "Seeds",
    slug: "tomato-seeds",
    icon: "/categories/seeds.png",
    banner: "/banners/banner1.png",
  },
  {
    name: "Fertilizers",
    slug: "fertilizers",
    icon: "/categories/fertilizers.png",
    banner: "/banners/banner2.png",
  },
  {
    name: "Crop Protection",
    slug: "bio-fertilizers",
    icon: "/categories/animal-feed.png",
    banner: "/banners/banner3.png",
  },
  {
    name: "Growth Boosters",
    slug: "biostimulants",
    icon: "/categories/plants.png",
    banner: "/banners/banner4.png",
  },
  {
    name: "Tools",
    slug: "sprayers",
    icon: "/categories/tools.png",
    banner: "/banners/banner5.png",
  },
  {
    name: "Irrigation",
    slug: "garden-tools",
    icon: "/categories/sprayers.png",
    banner: "/banners/banner6.png",
  },
];

// ===================================================
export default function Home() {
  const slides = [...homeCategories, homeCategories[0]]; // 👈 clone first slide
  const length = homeCategories.length;

  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const timeoutRef = useRef(null);

  // ================= AUTO SLIDE (2s) =================
  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setIsTransitioning(true);
      setCurrent((prev) => prev + 1);
    }, 2000);

    return () => clearTimeout(timeoutRef.current);
  }, [current]);

  // ================= TOUCH SWIPE =================
  const startX = useRef(0);
  const endX = useRef(0);

  const handleTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const handleTouchMove = (e) => (endX.current = e.touches[0].clientX);
  const handleTouchEnd = () => {
    if (startX.current - endX.current > 50) {
      setIsTransitioning(true);
      setCurrent((prev) => prev + 1);
    } else if (endX.current - startX.current > 50) {
      setIsTransitioning(true);
      setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
    }
  };

  return (
    <>
      {/* ================= CATEGORY PANEL ================= */}
      <div className="overflow-x-auto py-2 bg-gradient-to-r from-green-500 to-blue-500">
        <div className="flex gap-5 px-4">
          {homeCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}`}
              className="flex-shrink-0 flex flex-col items-center text-white min-w-[64px]"
            >
              <div className="w-12 h-12 bg-white rounded-full overflow-hidden shadow-md flex items-center justify-center">
                <img
                  src={cat.icon}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="mt-1 text-xs text-center leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>



      {/* ================= FEATURED PRODUCTS ================= */}
      <div className="px-6 py-8 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Featured Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
}
