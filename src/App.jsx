
import { useEffect, useMemo, useState } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

import { getFilteredProducts } from './utils/filterProducts';

import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Fetch products from API
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(
          'https://dummyjson.com/products?limit=100'
        );

        if (!response.ok) {
          throw new Error('Unable to fetch products.');
        }

        const data = await response.json();

        // Convert API data into our existing product format
        const formattedProducts = data.products.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price,
          category: product.category,
          description: product.description,
          image: product.thumbnail
        }));

        setProducts(formattedProducts);

      } catch (err) {
        setError('Products load nahi ho sakay. Internet check karke dobara try karein.');
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [reload]);

  // Get all categories from API products
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map(product => product.category))
    ];

    return ['All', ...uniqueCategories];
  }, [products]);

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    return getFilteredProducts(
      products,
      searchTerm,
      category,
      sortOrder
    );
  }, [products, searchTerm, category, sortOrder]);

  // Reset filters
  function resetFilters() {
    setSearchTerm('');
    setCategory('All');
    setSortOrder('default');
  }

  return (
    <>
      <Header />

      <main id="home">
        <Hero />

        <div className="main-container">

          <Filters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            category={category}
            setCategory={setCategory}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            categories={categories}
            resetFilters={resetFilters}
          />

          {loading ? (
            <div className="api-message">
              <h2>Loading Products...</h2>
              <p>Please wait while we fetch products from the server.</p>
            </div>
          ) : error ? (
            <div className="api-message">
              <h2>Something went wrong!</h2>
              <p>{error}</p>
              <button onClick={() => setReload(previous => previous + 1)}>
                Try Again
              </button>
            </div>
          ) : (
            <ProductList products={filteredProducts} />
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
