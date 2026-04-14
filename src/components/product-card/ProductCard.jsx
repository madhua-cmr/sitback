import PropTypes from 'prop-types';
import { useCart } from '../../containers/cart-context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './product-card.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const guaranteeText = product.guarantee === 1 ? '1 YEAR GUARANTEE' : `${product.guarantee} YEARS GUARANTEE`;

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <h2 className="product-card__name">{product.name}</h2>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>

        <p className="product-card__description">{product.description}</p>

        <div className="product-card__guarantee">
          <span className="product-card__guarantee-icon">✓</span>
          <span className="product-card__guarantee-text">{guaranteeText}</span>
        </div>

        <button
          className="product-card__add-btn"
          onClick={() => addToCart(product)}
          aria-label={`Add ${product.name} to cart`}
        >
          ADD TO CART
        </button>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    guarantee: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductCard;
