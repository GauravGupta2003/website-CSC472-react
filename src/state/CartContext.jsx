import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "golden-spoon-react-cart";
const CartContext = createContext(null);

function readInitialCart() {
  try {
    const savedCart = window.localStorage.getItem(STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readInitialCart);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  function addItem(item) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((entry) => entry.name === item.name);

      if (existingItem) {
        return currentCart.map((entry) =>
          entry.name === item.name
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }

      return [...currentCart, { ...item, quantity: 1 }];
    });
  }

  function removeItem(name) {
    setCart((currentCart) => currentCart.filter((entry) => entry.name !== name));
  }

  function clearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        addItem,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return value;
}
