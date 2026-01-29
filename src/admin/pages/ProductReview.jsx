import { useState } from "react";

const ProductReview = () => {
  const [search, setSearch] = useState("");
  const [previewImage, setPreviewImage] = useState(null);
  const [approvedProducts, setApprovedProducts] = useState([]);


  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Organic Fertilizer",
      manufacturer: "GreenGrow Pvt Ltd",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShH7fXiwQ25QpaMqzCR_MQUG1vcnv3hnl3ZA&s",
      status: "Pending",
    },
    {
      id: 2,
      name: "Hybrid Seeds",
      manufacturer: "AgroSeed Pvt Ltd",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMVCBbegyYY3mUVBnVHZEPo1AiS02fiXZVMQ&s",
      status: "Pending",
    },
  ]);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.manufacturer.toLowerCase().includes(search.toLowerCase())
  );

 const handleApprove = (product) => {
  setApprovedProducts((prev) => [...prev, product]);
  setProducts((prev) => prev.filter((p) => p.id !== product.id));
};



  const handleReject = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header + Search */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Product Review Requests
        </h1>

        <div className="relative w-72">
          <input
            type="text"
            placeholder="Search product or manufacturer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm
                       focus:ring-2 focus:ring-green-500"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:cursor-pointer">
            🔍
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 border">Image</th>
              <th className="px-4 py-3 border">Product</th>
              <th className="px-4 py-3 border">Manufacturer</th>
              <th className="px-4 py-3 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 border">
                  <img
                    src={product.image}
                    alt={product.name}
                    onClick={() => setPreviewImage(product.image)}
                    className="w-24 h-24 object-cover rounded cursor-pointer border hover:scale-105 transition"
                  />
                </td>

                <td className="px-4 py-3 border font-medium">
                  {product.name}
                </td>

                <td className="px-4 py-3 border">
                  {product.manufacturer}
                </td>

                <td className="px-4 py-3 border">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleApprove(product)}
                      className="px-4 py-1.5 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(product.id)}
                      className="px-4 py-1.5 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No product requests found
          </div>
        )}
      </div>

      {/* IMAGE PREVIEW MODAL */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 max-w-2xl w-full relative">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
            >
              ✕
            </button>

            <img
              src={previewImage}
              alt="Preview"
              className="w-full max-h-[70vh] p-2 object-contain rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductReview;
