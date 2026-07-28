import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import CartSummary from "../components/CartSummary";
import PageHero from "../components/PageHero";
import { fetchMenuItems } from "../lib/api";
import { useCart } from "../state/CartContext";

function formatPrice(price) {
  return `$${price.toFixed(0)}`;
}

export default function MenuPage() {
  const { addItem, isUpdating: isCartUpdating } = useCart();
  const location = useLocation();
  const orderPlaced = location.state?.orderPlaced;
  const orderId = location.state?.orderId;
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    fetchMenuItems()
      .then(({ items }) => {
        if (!isActive) {
          return;
        }

        setMenuItems(items);
        setError("");
      })
      .catch((nextError) => {
        if (!isActive) {
          return;
        }

        setError(nextError.message ?? "Unable to load the menu.");
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const groupedItems = menuItems.reduce((groups, item) => {
    if (!groups[item.category]) {
      groups[item.category] = [];
    }

    groups[item.category].push(item);
    return groups;
  }, {});

  const menuSections = Object.entries(groupedItems).map(([title, items]) => ({
    title,
    items,
  }));

  return (
    <>
      <PageHero
        eyebrow="Our Menu"
        title="Favorites from the Kitchen"
        description="Explore appetizers, main courses, desserts, and drinks, then add any item to your cart."
      />

      <section className="pb-5">
        <div className="container">
          {orderPlaced && (
            <div className="alert alert-success border-0 glass-card mb-4" role="alert">
              Your order has been placed successfully{orderId ? ` (order #${orderId.slice(-6)})` : ""}.
              Thank you for choosing Golden Spoon Bistro.
            </div>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="row g-4 align-items-start">
            <div className="col-lg-8">
              {isLoading ? (
                <div className="glass-card p-4">
                  <p className="mb-0 text-secondary">Loading menu items...</p>
                </div>
              ) : (
                <div className="row g-4">
                  {menuSections.map((section) => (
                    <div className="col-md-6" key={section.title}>
                      <article className="glass-card h-100 p-4">
                        <h2 className="section-title mb-4">{section.title}</h2>
                        <div className="d-grid gap-3">
                          {section.items.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              className="menu-item-button text-start"
                              onClick={() => addItem(item.id)}
                              disabled={isCartUpdating}
                            >
                              <div className="d-flex justify-content-between gap-3 align-items-start">
                                <div>
                                  <h3 className="item-title mb-1">{item.name}</h3>
                                  <p className="mb-0 text-secondary">{item.description}</p>
                                </div>
                                <span className="price-pill">{formatPrice(item.price)}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="col-lg-4">
              <div className="sticky-summary">
                <CartSummary />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
