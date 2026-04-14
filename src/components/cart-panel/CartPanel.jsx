import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useCart } from '../../containers/cart-context/CartContext';
import { formatPrice } from '../../utils/helpers';
import './cart-panel.css';

const CartPanel = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, totalAmount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) return null;

  const handlePlaceOrder = () => {
    navigate('/confirmOrder');
  };

  return (
    <aside className="cart-panel">
      <h3 className="cart-panel__title">MY CART</h3>

      <div className="cart-panel__items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-panel__item">
            <img
              src={item.image}
              alt={item.name}
              className="cart-panel__item-image"
            />
            <div className="cart-panel__item-details">
              <p className="cart-panel__item-name">{item.name}</p>
              <p className="cart-panel__item-price">{formatPrice(item.price)}</p>
              <div className="cart-panel__item-qty">
                <button
                  className="cart-panel__qty-btn"
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="cart-panel__qty-value">{item.quantity}</span>
                <button
                  className="cart-panel__qty-btn"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-panel__footer">
        <div className="cart-panel__total">
          <span className="cart-panel__total-label">TOTAL AMOUNT</span>
          <span className="cart-panel__total-value">{formatPrice(totalAmount)}</span>
        </div>
        <button
          className="cart-panel__place-order-btn"
          onClick={handlePlaceOrder}
        >
          PLACE ORDER
        </button>
      </div>
    </aside>
  );
};

CartPanel.propTypes = {};

export default CartPanel;
