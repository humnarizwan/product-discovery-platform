import { PackageOpen, SearchX } from 'lucide-react';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products }) {
  return (
    <section className="product-list-section" id="products">

      <div className="product-list-heading">
        <div>
          <span className="section-tag">OUR COLLECTION</span>
          <h2>Explore Our Products</h2>
          <p>Find the perfect products for your everyday needs.</p>
        </div>

        <div className="product-count">
          <PackageOpen size={19} />
          <span>{products.length} Products Found</span>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="products-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <SearchX size={48} />
          <h3>No Products Found</h3>
          <p>Try changing your search or filter options.</p>
        </div>
      )}

    </section>
  );
}

export default ProductList;