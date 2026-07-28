import { createContext, useContext, useEffect, useState } from "react";
import {
  addCartItem,
  clearCartItems,
  createCart,
  fetchCart,
  removeCartItem,
  submitOrder,
  updateCartItem,
} from "../lib/api";

const STORAGE_KEY = "golden-spoon-react-cart-id";
const CartContext = createContext(null);
let cartBootstrapPromise = null;

function getStoredCartId() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeCartId(cartId) {
  try {
    if (cartId) {
      window.localStorage.setItem(STORAGE_KEY, cartId);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    return;
  }
}

function getErrorMessage(error) {
  if (Array.isArray(error?.details) && error.details.length > 0) {
    return error.details.join(" ");
  }

  return error?.message ?? "Something went wrong.";
}

function emptyCartState() {
  return {
    id: null,
    items: [],
    total: 0,
  };
}

async function bootstrapCart() {
  const storedCartId = getStoredCartId();

  if (storedCartId) {
    try {
      const { cart } = await fetchCart(storedCartId);
      return cart;
    } catch (error) {
      if (error.status !== 404) {
        throw error;
      }
    }
  }

  const { cart } = await createCart();
  return cart;
}

export function CartProvider({ children }) {
  const [cartState, setCartState] = useState(emptyCartState);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState("");

  function applyCart(cart) {
    storeCartId(cart.id);
    setCartState({
      id: cart.id,
      items: cart.items,
      total: cart.total,
    });
  }

  useEffect(() => {
    let isActive = true;

    if (!cartBootstrapPromise) {
      cartBootstrapPromise = bootstrapCart().finally(() => {
        cartBootstrapPromise = null;
      });
    }

    setIsLoading(true);

    cartBootstrapPromise
      .then((cart) => {
        if (!isActive) {
          return;
        }

        applyCart(cart);
        setError("");
      })
      .catch((nextError) => {
        if (!isActive) {
          return;
        }

        setError(getErrorMessage(nextError));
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

  async function runCartMutation(mutation) {
    if (!cartState.id) {
      return null;
    }

    setIsUpdating(true);

    try {
      const nextCart = await mutation(cartState.id);
      applyCart(nextCart);
      setError("");
      return nextCart;
    } catch (nextError) {
      const message = getErrorMessage(nextError);
      setError(message);
      throw nextError;
    } finally {
      setIsUpdating(false);
    }
  }

  function addItem(menuItemId, quantity = 1) {
    return runCartMutation(async (cartId) => {
      const { cart } = await addCartItem(cartId, menuItemId, quantity);
      return cart;
    });
  }

  function updateItemQuantity(itemId, quantity) {
    return runCartMutation(async (cartId) => {
      const { cart } = await updateCartItem(cartId, itemId, quantity);
      return cart;
    });
  }

  function removeItem(itemId) {
    return runCartMutation(async (cartId) => {
      const { cart } = await removeCartItem(cartId, itemId);
      return cart;
    });
  }

  function clearCart() {
    return runCartMutation(async (cartId) => {
      const { cart } = await clearCartItems(cartId);
      return cart;
    });
  }

  function placeOrder(orderData) {
    return runCartMutation(async (cartId) => {
      const { order, cart } = await submitOrder({
        ...orderData,
        cartId,
      });

      return {
        ...cart,
        order,
      };
    }).then((nextCart) => nextCart?.order ?? null);
  }

  const value = {
    cartId: cartState.id,
    cart: cartState.items,
    total: cartState.total,
    isLoading,
    isUpdating,
    error,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart,
    placeOrder,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return value;
}
