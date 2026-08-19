import { createSlice } from "@reduxjs/toolkit";
import productsData from "../data/products.json";

const initialState = {
  products: productsData,
  loading: false,
  error: "",
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    // Add Product
    addProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Date.now(),
        price: Number(action.payload.price),
        stock: Number(action.payload.stock),
      };

      state.products.push(newProduct);
    },

    // Update Product
    updateProduct: (state, action) => {
      const { id, updatedProduct } = action.payload;

      const product = state.products.find(
        (product) => product.id === id
      );

      if (product) {
        product.name = updatedProduct.name;
        product.category = updatedProduct.category;
        product.price = Number(updatedProduct.price);
        product.stock = Number(updatedProduct.stock);
      }
    },

    // Delete Product
    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
} = productSlice.actions;

export default productSlice.reducer;