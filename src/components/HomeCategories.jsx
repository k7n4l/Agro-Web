import { Link } from "react-router-dom";
import categories from "../data/homeCategories";

export default function HomeCategories() {
  return (
    <div className="bg-gradient-to-r from-green-500 to-blue-500 py-6">
      <div className="max-w-6xl mx-auto grid grid-cols-3 sm:grid-cols-6 gap-6 text-center">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            to={`/products/${cat.slug}`}
            className="flex flex-col items-center text-white"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
              <img
                src={cat.icon}
                alt={cat.name}
                className="w-10 h-10 object-contain"
              />
            </div>
            <span className="mt-2 text-sm font-medium">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
