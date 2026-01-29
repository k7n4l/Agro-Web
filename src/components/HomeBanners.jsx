import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import homeCategories from "../data/homeCategories";

export default function HomeBanners() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 3 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === homeCategories.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent(current === homeCategories.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? homeCategories.length - 1 : current - 1);
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 mt-8">
      {/* Image */}
      <Link to={`/products/${homeCategories[current].slug}`}>
        <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden shadow-lg">
          <img
            src={homeCategories[current].banner}
            alt={homeCategories[current].name}
            className="w-full h-full object-cover transition-all duration-700"
          />

          {/* Overlay text */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white text-2xl font-bold">
              {homeCategories[current].name}
            </h2>
          </div>
        </div>
      </Link>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow"
      >
        ◀
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow"
      >
        ▶
      </button>

      {/* Dots */}
      <div className="flex justify-center mt-3 gap-2">
        {homeCategories.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-green-600" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
