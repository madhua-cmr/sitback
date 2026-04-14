import { useNavigate } from 'react-router-dom';
import { useCart } from '../../containers/cart-context/CartContext';
import { useAuth } from '../../containers/auth-context/AuthContext';
import { formatPrice } from '../../utils/helpers';
import './confirmation.css';

const Confirmation = () => {
  const { cartItems, totalAmount, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    clearCart();
    navigate('/categories/couches');
  };

  return (
    <div className="confirmation-page">
      <div className="confirmation-page__container">
        <h1 className="confirmation-page__title">Order Confirmation</h1>
        <p className="confirmation-page__message">
          Thank you{currentUser ? `, ${currentUser.name}` : ''}, for shopping with us.
          The items will be delivered within 7 days.
        </p>

        <div className="confirmation-page__items">
          {cartItems.map((item) => (
            <div key={item.id} className="confirmation-item">
              <img
                src={item.image}
                alt={item.name}
                className="confirmation-item__image"
              />
              <div className="confirmation-item__details">
                <p className="confirmation-item__name">{item.name}</p>
                <p className="confirmation-item__price">{formatPrice(item.price)}</p>
                <p className="confirmation-item__qty">Quantity: {item.quantity}</p>
                <p className="confirmation-item__description">
                  Lorem ipsum is simply dummy text of the printing and typesetting
                  industry. Lorem ipsum has been the industry&apos;s standard dummy text
                  ever since the 1500s.
                </p>
              </div>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <div className="confirmation-page__total">
            <span className="confirmation-page__total-label">Total:</span>
            <span className="confirmation-page__total-value">{formatPrice(totalAmount)}</span>
          </div>
        )}

        <button
          className="confirmation-page__continue-btn"
          onClick={handleContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
