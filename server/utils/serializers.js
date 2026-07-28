export function serializeMenuItem(menuItem) {
  return {
    id: menuItem._id.toString(),
    category: menuItem.category,
    name: menuItem.name,
    price: menuItem.price,
    description: menuItem.description,
    isAvailable: menuItem.isAvailable,
  };
}

export function serializeCart(cart) {
  const items = cart.items.map((item) => ({
    id: item._id.toString(),
    menuItemId: item.menuItem._id.toString(),
    category: item.menuItem.category,
    name: item.menuItem.name,
    description: item.menuItem.description,
    price: item.menuItem.price,
    quantity: item.quantity,
    lineTotal: item.menuItem.price * item.quantity,
  }));

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);

  return {
    id: cart._id.toString(),
    items,
    total,
    createdAt: cart.createdAt,
    updatedAt: cart.updatedAt,
  };
}

export function serializeOrder(order) {
  return {
    id: order._id.toString(),
    customerName: order.customerName,
    orderMethod: order.orderMethod,
    paymentLast4: order.paymentLast4,
    expiryDate: order.expiryDate,
    deliveryAddress: order.deliveryAddress,
    deliveryNotes: order.deliveryNotes,
    items: order.items.map((item) => ({
      menuItemId: item.menuItemId?.toString() ?? null,
      category: item.category,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    total: order.total,
    status: order.status,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}
