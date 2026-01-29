import {useState} from 'react'

const AddManufacturerModal = ({ onClose, onAdd }) => {
    const [companyName, setcompanyName] = useState("");
    const [bossNumber, setBossNumber] = useState("");
    const [conNumber, setConNumber] = useState("");
    const [email, setEmail] = useState("");
    const [products, setProducts] = useState("");

    const handleSubmit = () => {
    const newManufacturer = {
      id: Date.now(),
      companyName,
      bossNumber,
      contactPersonMobile: conNumber,
      email,
      products: products.split(",").map((p) => p.trim()),
      status: "Active",
    };

    onAdd(newManufacturer);
    onClose();
  };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-md rounded-lg p-6">

                <h2 className="text-xl font-semibold mb-4">
                    Add Manufacturer
                </h2>

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Company Name"
                        className="w-full border p-2 rounded"
                        value={companyName}
                        onChange={(e) => setcompanyName(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Owner Number"
                        className="w-full border p-2 rounded"
                        value={bossNumber}
                        onChange={(e) => setBossNumber(e.target.value)}

                    />
                    <input
                        type="text"
                        placeholder="Manager Number"
                        className="w-full border p-2 rounded"
                        value={conNumber}
                        onChange={(e) => setConNumber(e.target.value)}

                    />
                    <input
                        type="text"
                        placeholder="Email"
                        className="w-full border p-2 rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}

                    />
                    <input
                        type="text"
                        placeholder="Products Seperated By commas"
                        className="w-full border p-2 rounded"
                        value={products}
                        onChange={(e) => setProducts(e.target.value)}

                    />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 border rounded"
                    >
                        Cancel
                    </button>

                    <button  onClick={handleSubmit} className="px-4 py-2 bg-green-700 text-white rounded">
                        Add
                    </button>
                </div>

            </div>
        </div>
    )
}

export default AddManufacturerModal
