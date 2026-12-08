
export function searchProducts(products, searchTerm) {
  return products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );
}

export function filterByCategory(products, category) {
  if (category === 'All') {
    return products;
  }

  return products.filter(
    product => product.category === category
  );
}

export function sortByPrice(products, sortOrder) {
  const sortedProducts = [...products];

  if (sortOrder === 'low-to-high') {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sortOrder === 'high-to-low') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return sortedProducts;
}

export function getFilteredProducts(
  products,
  searchTerm,
  category,
  sortOrder
) {
  let result = searchProducts(products, searchTerm);
  result = filterByCategory(result, category);
  result = sortByPrice(result, sortOrder);

  return result;
}
