import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductsByCategory } from '../../services/api/api';
import ProductCard from '../../components/product-card/ProductCard';
import CartPanel from '../../components/cart-panel/CartPanel';
import { useCart } from '../../containers/cart-context/CartContext';
import './shopping.css';

const Shopping = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { cartItems } = useCart();

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProductsByCategory(categoryId);
        setProducts(data);
      } catch {
        setError('Failed to load products. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [categoryId]);

  const hasCart = cartItems.length > 0;

  return (
    <div className="shopping-page">
      <div className={`shopping-page__layout ${hasCart ? 'shopping-page__layout--with-cart' : ''}`}>
        <main className="shopping-page__main">
          {isLoading && (
            <div className="shopping-page__loader">
              <div className="shopping-page__spinner" />
              <p className="shopping-page__loader-text">Loading products...</p>
            </div>
          )}

          {error && !isLoading && (
            <p className="shopping-page__error">{error}</p>
          )}

          {!isLoading && !error && (
            <div className="shopping-page__grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

        {hasCart && <CartPanel />}
      </div>
    </div>
  );
};

export default Shopping;
