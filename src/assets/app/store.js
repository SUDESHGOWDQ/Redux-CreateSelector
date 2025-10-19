import {configureStore} from '@reduxjs/toolkit';
import ProductReducer from '../feature/ProductSlice.js';

export const store = configureStore({
	reducer:{
		products: ProductReducer,
	}
})

