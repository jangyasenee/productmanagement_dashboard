import { useEffect, useState } from "react";
// import { useProducts } from "./context/ProductContext";
import { useDispatch } from "react-redux";

import {
  addProduct,
  updateProduct,
} from "./redux/productSlice";

const ProductForm = ({ editingProduct, setEditingProduct }) => {
  // const { addProduct, updateProduct } = useProducts();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const [formError, setFormError] = useState("");


  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        category: editingProduct.category,
        price: editingProduct.price,
        stock: editingProduct.stock,
      });
    } else {
      setFormData({
        name: "",
        category: "",
        price: "",
        stock: "",
      });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormError("");

    if (
      !formData.name ||
      !formData.category ||
      !formData.price ||
      !formData.stock
    ) {
      setFormError("Please fill all fields.");
      return;
    }

    

    

    if (editingProduct) {
    dispatch(
      updateProduct({
        id: editingProduct.id,
        updatedProduct: formData,
      })
    );

    setEditingProduct(null);
  } else {
    dispatch(addProduct(formData));
  }

    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
    });
  };

  const handleCancel = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
    });

    setFormError("");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">

      <h2 className="text-xl font-semibold mb-5">
        {editingProduct ? "Edit Product" : "Add New Product"}
      </h2>

      {formError && (
        <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4">
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

          
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium mb-2">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">
                Select Category
              </option>

              <option value="Electronics">
                Electronics
              </option>

              <option value="Shoes">
                Shoes
              </option>

              <option value="Clothing">
                Clothing
              </option>
            </select>
          </div>

        
          <div>
            <label className="block text-sm font-medium mb-2">
              Price
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium mb-2">
              Stock
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Enter stock"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>

        <div className="flex gap-3 mt-5">

          <button
            type="submit"
            className="bg-blue-300 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium"
          >
            {editingProduct ? "Update Product" : "Add Product"}
          </button>

          {editingProduct && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
            >
              Cancel
            </button>
          )}

        </div>

      </form>
    </div>
  );
};

export default ProductForm;