import { useParams } from "react-router-dom"; 
import products from "../data/products"; 
import ProductCard from "../components/ProductCard"; 
export default function ProductsPage() { 
const { subcategory } = useParams(); 
 
const filteredProducts = products.filter( 
(product) => product.subcategory === subcategory 
); 
 
  return ( 
    <div className="px-6 py-6"> 
      {/* Page Heading */} 
      <h1 className="text-2xl font-bold mb-6 capitalize"> 
        {subcategory.replace("-", " ")} 
      </h1> 
 
      {/* No products case */} 
      {filteredProducts.length === 0 ? ( 
        <p className="text-gray-500"> 
          No products found in this category. 
        </p> 
      ) : ( 
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"> 
          {filteredProducts.map((product) => ( 
            <ProductCard key={product.id} product={product} /> 
          ))} 
        </div> 
      )} 
    </div> 
  ); 
}
