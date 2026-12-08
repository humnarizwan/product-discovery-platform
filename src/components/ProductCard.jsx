
import { Tag, ShoppingBag } from 'lucide-react';
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <div className="product-image">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <ShoppingBag size={48} />
        )}
      </div>

      <div className="product-info">

        <span className="product-category">
          <Tag size={13} />
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <h4>Rs. {product.price.toLocaleString('en-PK')}</h4>
          <span className="product-label">Available</span>
        </div>

      </div>
    </div>
  );
}

export default ProductCard;
