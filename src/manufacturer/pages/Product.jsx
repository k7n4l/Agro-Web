import { useState } from "react";

const Product = () => {
  const [products, setProducts] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = e.target.document.files[0];

    const newProduct = {
      name: e.target.name.value,
      category: e.target.category.value,
      quantity: e.target.quantity.value,
      unit: e.target.unit.value,
      ingredients: e.target.ingredients.value,
      document: file,
      status: "Pending",
    };

    setProducts([...products, newProduct]);
    e.target.reset();
  };

  return (
    <div className="p-6 space-y-8">

      <h1 className="text-3xl font-bold text-gray-800">Products</h1>

      {/* ADD PRODUCT FORM */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            name="name"
            placeholder="Product Name"
            required
            className="border rounded-lg p-2"
          />

          <select
            name="category"
            required
            className="border rounded-lg p-2"
          >
            <option value="">Select Category</option>
            <option value="Fertilizer">Fertilizer</option>
            <option value="Pesticide">Pesticide</option>
            <option value="Seeds">Seeds</option>
            <option value="Equipment">Equipment</option>
          </select>

          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            required
            className="border rounded-lg p-2"
          />

          <select
            name="unit"
            required
            className="border rounded-lg p-2"
          >
            <option value="">Select Unit</option>
            <option value="kg">Kg</option>
            <option value="liters">Liters</option>
            <option value="pack">Pack</option>
          </select>

          <textarea
            name="ingredients"
            placeholder="Ingredients / Composition"
            className="border rounded-lg p-2 col-span-full"
          />

          <input
            name="document"
            type="file"
            accept=".pdf,image/*"
            className="border rounded-lg p-2 col-span-full"
          />

          <button
            className="bg-emerald-600 text-white py-2 rounded-lg col-span-full hover:bg-emerald-700 transition"
          >
            Submit for Verification
          </button>

        </form>
      </div>

      {/* PRODUCT LIST */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-xl font-semibold mb-4">Your Products</h2>

        {products.length === 0 ? (
          <p className="text-gray-500">No products added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="py-2 px-3 text-left">Product</th>
                  <th className="py-2 px-3">Category</th>
                  <th className="py-2 px-3">Quantity</th>
                  <th className="py-2 px-3">Status</th>
                  <th className="py-2 px-3">Document</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr key={i} className="border-t hover:bg-gray-50">
                    <td className="py-2 px-3 font-medium">{p.name}</td>
                    <td className="py-2 px-3">{p.category}</td>
                    <td className="py-2 px-3">{p.quantity} {p.unit}</td>
                    <td className="py-2 px-3">
                      <span className="px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-700">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-2 px-3">
                      {p.document ? (
                        <a
                          href={URL.createObjectURL(p.document)}
                          target="_blank"
                          className="text-blue-600 underline"
                        >
                          View
                        </a>
                      ) : (
                        "N/A"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default Product;
