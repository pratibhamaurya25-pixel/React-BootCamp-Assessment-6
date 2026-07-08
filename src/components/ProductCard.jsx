import React, { memo, useMemo } from 'react';

const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  const productPrice = useMemo(() => `${product.price.toFixed(2)}`, [product.price]);

  return (
    <article className="product-card">
      <img src={product.thumbnail} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <span className="price">{productPrice}</span>
          <span className="rating">{product.rating}</span>
        </div>
        <button type="button" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
});

export default ProductCard;


