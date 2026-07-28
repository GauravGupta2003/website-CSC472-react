import { Router } from "express";
import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import { serializeCart, serializeOrder } from "../utils/serializers.js";

const router = Router();

function isValidObjectId(value) {
  return mongoose.Types.ObjectId.isValid(value);
}

async function fetchCart(cartId) {
  return Cart.findById(cartId).populate("items.menuItem");
}

router.get("/", async (_request, response, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    response.json({ orders: orders.map(serializeOrder) });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (request, response, next) => {
  try {
    const {
      cartId,
      customerName,
      orderMethod,
      cardNumber,
      expiryDate,
      streetAddress = "",
      city = "",
      zipCode = "",
      deliveryNotes = "",
    } = request.body;

    if (!isValidObjectId(cartId)) {
      response.status(400).json({ message: "A valid cart ID is required." });
      return;
    }

    const cart = await fetchCart(cartId);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    if (cart.items.length === 0) {
      response.status(400).json({ message: "Cannot place an order with an empty cart." });
      return;
    }

    if (orderMethod === "delivery" && (!streetAddress || !city || !zipCode)) {
      response.status(400).json({ message: "Delivery address is required for delivery orders." });
      return;
    }

    const digitsOnlyCardNumber = String(cardNumber ?? "").replace(/\D/g, "");

    if (digitsOnlyCardNumber.length < 4) {
      response.status(400).json({ message: "A valid card number is required." });
      return;
    }

    const orderItems = cart.items.map((item) => ({
      menuItemId: item.menuItem._id,
      category: item.menuItem.category,
      name: item.menuItem.name,
      price: item.menuItem.price,
      quantity: item.quantity,
    }));

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      customerName,
      orderMethod,
      paymentLast4: digitsOnlyCardNumber.slice(-4),
      expiryDate,
      deliveryAddress:
        orderMethod === "delivery"
          ? {
              streetAddress,
              city,
              zipCode,
            }
          : undefined,
      deliveryNotes,
      items: orderItems,
      total,
    });

    cart.items = [];
    await cart.save();

    const refreshedCart = await fetchCart(cartId);

    response.status(201).json({
      order: serializeOrder(order),
      cart: serializeCart(refreshedCart),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
