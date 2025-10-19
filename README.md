
## Why use `createSelector`?

`createSelector` is a utility from the [Reselect](https://github.com/reduxjs/reselect) library, commonly used with Redux. It allows you to create memoized selector functions for efficiently deriving data from the Redux store.

### Benefits of `createSelector`

- **Performance Optimization:**
	- `createSelector` memoizes the output. It only recalculates the result when its input values change, preventing unnecessary recalculations and re-renders.
- **Derived Data:**
	- You can compute derived data (e.g., filtered lists, computed totals) from the Redux state without storing redundant data in the store.
- **Composability:**
	- Selectors can be composed together, making your state selection logic modular and reusable.
- **Separation of Concerns:**
	- Keeps your components clean by moving complex state selection logic out of the UI layer.

### Example

```js
import { createSelector } from 'reselect';

const selectProducts = state => state.products;
const selectFilter = state => state.filter;

const selectFilteredProducts = createSelector(
	[selectProducts, selectFilter],
	(products, filter) => products.filter(product => product.category === filter)
);
```

In this example, `selectFilteredProducts` will only recompute when `products` or `filter` changes, improving performance and maintainability.
