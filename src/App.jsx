import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setCategory } from './assets/feature/ProductSlice';
import { selectFilteredProducts } from './assets/feature/ProductSelectors';
import './App.css'; 


const App = () => {
	const dispatch = useDispatch();
	const products = useSelector(selectFilteredProducts);
	const selectedCategory = useSelector((state) => state.products.selectedCategory);

	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	const handleCategoryChange = (e) => {
		dispatch(setCategory(e.target.value));
	};

	return (
		<div className="app-container">
			<nav>
				<h1 className="app-title">Product Store</h1>
				<select value={selectedCategory} onChange={handleCategoryChange}>
					<option value="all">All Categories</option>
					<option value="electronics">Electronics</option>
					<option value="jewelery">Jewelery</option>
					<option value="mens-clothing">Men's Clothing</option>
					<option value="womens-clothing">Women's Clothing</option>
				</select>
			</nav>
			<div className="products-grid">
				{products.map((item) => (
					<div key={item.id} className="product-card">
						<img src={item.image} alt={item.title} className="product-image" />
						<h3 className="product-title">{item.title}</h3>
						<p className="product-description">{item.description}</p>
						<p className="product-price">${item.price}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default App;
