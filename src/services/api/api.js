import productsData from '../../assets/products.json';

const API_BASE = 'https://jsonmockserver.vercel.app/api/shopping/furniture';

export const fetchCategories = async () => {
  try {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('API unavailable');
    return await res.json();
  } catch {
    // Fallback to local mock data
    return [
      { id: 'couches', label: 'COUCHES' },
      { id: 'chairs', label: 'CHAIRS' },
    ];
  }
};

export const fetchProductsByCategory = async (categoryId) => {
  try {
    const res = await fetch(`${API_BASE}/products?category=${categoryId}`);
    if (!res.ok) throw new Error('API unavailable');
    return await res.json();
  } catch {
    // Fallback to local mock data
    return productsData[categoryId] || [];
  }
};
