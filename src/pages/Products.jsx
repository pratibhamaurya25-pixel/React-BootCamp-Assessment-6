import { Suspense, lazy, useCallback, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
import { useProductFilters } from "../hooks/useProductFilters";

const CheckoutModal = lazy(() => import("../components/CheckoutModal"));

async function fetchProducts() {
  const response = await fetch("https://dummyjson.com/products");
  if (!response.ok) {
    throw new Error("Unable to fetch products");
  }
  const data = await response.json();
  return data.products;
}

async function addToCartRequest(product) {
  const response = await fetch("https://dummyjson.com/carts/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId: product.id, quantity: 1 }),
  });

  if (!response.ok) {
    throw new Error("Unable to add product to cart");
  }

  return response.json();
}

function Products() {
  const [cartCount, setCartCount] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);

  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const {
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
    filteredProducts,
  } = useProductFilters(products);

  const addToCartMutation = useMutation({
    mutationFn: addToCartRequest,
    onMutate: async (product) => {
      const previousCount = cartCount;
      setCartCount((current) => current + 1);
      return { previousCount, product };
    },
    onError: (_error, _product, context) => {
      if (context?.previousCount !== undefined) {
        setCartCount(context.previousCount);
      }
    },
    onSuccess: () => {
      setCartCount((current) => current);
    },
  });

  const handleAddToCart = useCallback(
    (product) => {
      addToCartMutation.mutate(product);
    },
    [addToCartMutation],
  );

  const productGrid = useMemo(
    () =>
      filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      )),
    [filteredProducts, handleAddToCart],
  );

  if (isLoading) {
    return (
      <div className="page-shell">
        <div className="spinner" aria-label="Loading products" />
      </div>
    );
  }

  if (isError) {
    return <div className="page-shell">{error.message}</div>;
  }

  return (
    <div className="page-shell">
      <header className="top-bar">
        <div>
          <h1>Product Dashboard</h1>
          <p>Browse products with a fast, optimistic cart experience.</p>
        </div>
        <div className="top-bar-actions">
          <span className="cart-count">Cart: {cartCount}</span>
          <button type="button" onClick={() => setShowCheckout(true)}>
            Proceed to Checkout
          </button>
        </div>
      </header>

      <section className="controls">
        <input
          type="search"
          placeholder="Search by name"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <select
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </section>

      <section className="product-grid">{productGrid}</section>

      {showCheckout && (
        <Suspense
          fallback={<div className="modal-backdrop">Loading checkout…</div>}
        >
          <CheckoutModal onClose={() => setShowCheckout(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default Products;



