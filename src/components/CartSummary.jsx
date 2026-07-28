import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext";

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

export default function CartSummary({ checkoutMode = false }) {
  const { cart, total, clearCart, removeItem, updateItemQuantity, isLoading, isUpdating, error } =
    useCart();

  return (
    <aside className="glass-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
        <div>
          <p className="eyebrow mb-2">{checkoutMode ? "Order Summary" : "Shopping Cart"}</p>
          <h2 className="section-title mb-0">{checkoutMode ? "Your Cart" : "Your Order"}</h2>
        </div>
        {!checkoutMode && (
          <button
            className="btn btn-link text-decoration-none px-0"
            type="button"
            onClick={clearCart}
            disabled={isLoading || isUpdating}
          >
            Clear Cart
          </button>
        )}
      </div>

      {isLoading ? (
        <p className="text-secondary mb-4">Loading your cart...</p>
      ) : cart.length === 0 ? (
        <p className="text-secondary mb-4">
          {checkoutMode
            ? "Your cart is empty. Please add items from the menu first."
            : "Your cart is empty."}
        </p>
      ) : (
        <div className="d-grid gap-3 mb-4">
          {cart.map((item) => (
            <div className="cart-row-item" key={item.name}>
              <div className="d-flex justify-content-between gap-3">
                <p className="fw-semibold mb-1">{item.name}</p>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
              <p className="text-secondary mb-2 small">
                Price: {formatPrice(item.price)} | Quantity: {item.quantity}
              </p>
              {!checkoutMode && (
                <div className="d-flex gap-2 flex-wrap">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    type="button"
                    onClick={() => updateItemQuantity(item.id, Math.max(1, item.quantity - 1))}
                    disabled={isUpdating}
                  >
                    -1
                  </button>
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    type="button"
                    onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                    disabled={isUpdating}
                  >
                    +1
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    type="button"
                    onClick={() => removeItem(item.id)}
                    disabled={isUpdating}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-danger small mb-0">{error}</p>}

      <div className="d-flex justify-content-between align-items-center border-top pt-3">
        <span className="fw-semibold">Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>

      {!checkoutMode && (
        <Link
          className={`btn btn-brand w-100 mt-4 ${cart.length === 0 ? "disabled" : ""}`}
          to="/checkout"
          aria-disabled={cart.length === 0}
          onClick={(event) => {
            if (cart.length === 0 || isLoading) {
              event.preventDefault();
            }
          }}
        >
          Complete Purchase
        </Link>
      )}
    </aside>
  );
}
