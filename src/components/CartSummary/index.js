import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const cartTotalAmount = cartList.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      )

      return (
        <div className="cart-summery-bg-container">
          <h1 className="order-total-text">
            Order Total: <span className="order-amount">{cartTotalAmount}</span>
          </h1>
          <p className="order-total-text">{cartList.length} Items in Cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
