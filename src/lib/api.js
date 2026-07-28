const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(payload?.message ?? "Request failed.");
    error.status = response.status;
    error.details = payload?.details;
    throw error;
  }

  return payload;
}

export function fetchMenuItems() {
  return request("/menu-items");
}

export function createCart() {
  return request("/carts", {
    method: "POST",
  });
}

export function fetchCart(cartId) {
  return request(`/carts/${cartId}`);
}

export function addCartItem(cartId, menuItemId, quantity = 1) {
  return request(`/carts/${cartId}/items`, {
    method: "POST",
    body: JSON.stringify({ menuItemId, quantity }),
  });
}

export function updateCartItem(cartId, itemId, quantity) {
  return request(`/carts/${cartId}/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(cartId, itemId) {
  return request(`/carts/${cartId}/items/${itemId}`, {
    method: "DELETE",
  });
}

export function clearCartItems(cartId) {
  return request(`/carts/${cartId}/items`, {
    method: "DELETE",
  });
}

export function submitOrder(orderData) {
  return request("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}
