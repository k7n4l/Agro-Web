import { useSearchParams } from "react-router-dom";
import { useMemo, useState } from "react";
import products from "../data/products"; // SAME products
import ProductCard from "../components/ProductCard"; // SAME card

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q")?.toLowerCase() || "";

  const [showFilter, setShowFilter] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [sort, setSort] = useState("relevance");

  /* 🔍 SEARCH – SAME AS BEFORE */
  const searchedProducts = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(query)
    );
  }, [query]);

  /* 🔃 SORT */
  const finalProducts = useMemo(() => {
    let list = [...searchedProducts];

    if (sort === "low-high") list.sort((a, b) => a.price - b.price);
    if (sort === "high-low") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [searchedProducts, sort]);

  return (
    <div className="px-3">

      {/* 🔘 FILTER | SORT BAR */}
      <div className="grid grid-cols-2 border-b mb-4">

        {/* FILTER */}
        <div className="relative flex justify-center">
          <button
            onClick={() => {
              setShowFilter(!showFilter);
              setShowSort(false);
            }}
            className="py-3 font-semibold text-green-700"
          >
            Filter
          </button>

          {showFilter && (
            <div className="absolute top-full mt-2 bg-white border rounded shadow w-64 p-3 z-40">
              <p className="font-semibold mb-2">Rating</p>
              {[5,4,3].map(r => (
                <div key={r} className="text-sm">
                  ⭐ {r} & above
                </div>
              ))}

              <p className="font-semibold mt-3 mb-2">Brand</p>
              {[...new Set(searchedProducts.map(p => p.brand))].map(b => (
                <div key={b} className="text-sm">{b}</div>
              ))}
            </div>
          )}
        </div>

        {/* SORT */}
        <div className="relative flex justify-center">
          <button
            onClick={() => {
              setShowSort(!showSort);
              setShowFilter(false);
            }}
            className="py-3 font-semibold text-green-700"
          >
            Sort
          </button>

          {showSort && (
            <div className="absolute top-full mt-2 bg-white border rounded shadow w-48 p-2 z-40">
              <div onClick={() => setSort("relevance")} className="p-2 hover:bg-green-50 cursor-pointer">
                Relevance
              </div>
              <div onClick={() => setSort("low-high")} className="p-2 hover:bg-green-50 cursor-pointer">
                Price: Low to High
              </div>
              <div onClick={() => setSort("high-low")} className="p-2 hover:bg-green-50 cursor-pointer">
                Price: High to Low
              </div>
              <div onClick={() => setSort("rating")} className="p-2 hover:bg-green-50 cursor-pointer">
                Rating
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 🧺 PRODUCTS – SAME UI AS BEFORE */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {finalProducts.length > 0 ? (
          finalProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>

    </div>
  );
}
