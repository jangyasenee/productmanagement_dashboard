import { useState } from "react";
import Navbar from "./component/Navbar";
import ProductForm from "./component/ProductForm";
import ProductTable from "./component/ProductTable";
import SearchFilter from "./component/SearchFilter";
// import { useProducts } from "./component/context/ProductContext";
import { useSelector } from "react-redux";

// import { loadProducts } from "./component/redux/productSlice";

function App() {
  // const { products, loading, error } = useProducts();
 const { products, loading, error } = useSelector(
    (state) => state.products
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editingProduct, setEditingProduct] = useState(null);

  
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-8">


        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Products
          </h2>

          <p className="text-gray-500 mt-1">
            Manage your products from one place.
          </p>
        </div>

        
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        
        <ProductForm
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
        />

        
        <SearchFilter
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

    
        <div className="mb-4">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-semibold">
              {filteredProducts.length}
            </span>{" "}
            products
          </p>
        </div>

    
        {loading ? (
          <div className="bg-white rounded-lg shadow-sm p-10 text-center">

            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>

            <p className="text-gray-500">
              Loading products...
            </p>

          </div>
        ) : (
          <ProductTable
            products={filteredProducts}
            onEdit={setEditingProduct}
          />
        )}

      </main>

    </div>
  );
}

export default App;