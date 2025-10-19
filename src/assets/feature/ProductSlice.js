import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';


export const fetchProducts = createAsyncThunk('products/fetchProducts', async() =>{
	const response = await axios.get('https://fakestoreapi.com/products')
	return response.data;
})



const ProductSlice = createSlice({
  name: 'products',
  initialState: {
    products: [],
    selectedCategory: 'all',
  },
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload;
    });
  },
});

export const { setCategory } = ProductSlice.actions;
export default ProductSlice.reducer;
