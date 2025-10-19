import { createSelector } from '@reduxjs/toolkit';


export const selectProducts = (state) => state.products.products;


export const selectCategory = (state) => state.products.selectedCategory;


export const selectFilteredProducts = createSelector(
  [selectProducts, selectCategory],
  (products, category) => {
    if (!category || category === 'all') return products;
    if (category === "mens-clothing") return products.filter(p => p.category === "men's clothing");
    if (category === "womens-clothing") return products.filter(p => p.category === "women's clothing");
    return products.filter((p) => p.category === category);
  }
);
