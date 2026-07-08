import { useMemo, useState } from 'react';

export function useProductFilters(products) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();
    let result = [...products];

    if (normalizedQuery) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(normalizedQuery)
      );
    }

    if (sortOrder === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchTerm, sortOrder]);

  return {
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
    filteredProducts,
  };
}
