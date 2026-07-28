import { Router } from "express";
import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import MenuItem from "../models/MenuItem.js";
import { serializeCart } from "../utils/serializers.js";

const router = Router();

function isValidObjectId(value) {
  return mongoose.Types.ObjectId.isValid(value);
}

async function fetchCart(cartId) {
  return Cart.findById(cartId).populate("items.menuItem");
}

router.post("/", async (_request, response, next) => {
  try {
    const cart = await Cart.create({ items: [] });
    const populatedCart = await fetchCart(cart._id);
    response.status(201).json({ cart: serializeCart(populatedCart) });
  } catch (error) {
    next(error);
  }
});

router.get("/:cartId", async (request, response, next) => {
  try {
    if (!isValidObjectId(request.params.cartId)) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    const cart = await fetchCart(request.params.cartId);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    response.json({ cart: serializeCart(cart) });
  } catch (error) {
    next(error);
  }
});

router.post("/:cartId/items", async (request, response, next) => {
  try {
    const { cartId } = request.params;
    const { menuItemId, quantity = 1 } = request.body;

    if (!isValidObjectId(cartId) || !isValidObjectId(menuItemId)) {
      response.status(400).json({ message: "A valid cart ID and menu item ID are required." });
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      response.status(400).json({ message: "Quantity must be a positive integer." });
      return;
    }

    const [cart, menuItem] = await Promise.all([fetchCart(cartId), MenuItem.findById(menuItemId)]);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    if (!menuItem) {
      response.status(404).json({ message: "Menu item not found." });
      return;
    }

    const existingItem = cart.items.find((item) => item.menuItem._id.equals(menuItem._id));

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        menuItem: menuItem._id,
        quantity,
      });
    }

    await cart.save();

    const populatedCart = await fetchCart(cartId);
    response.json({ cart: serializeCart(populatedCart) });
  } catch (error) {
    next(error);
  }
});

router.patch("/:cartId/items/:itemId", async (request, response, next) => {
  try {
    const { cartId, itemId } = request.params;
    const { quantity } = request.body;

    if (!isValidObjectId(cartId) || !isValidObjectId(itemId)) {
      response.status(400).json({ message: "A valid cart item ID is required." });
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      response.status(400).json({ message: "Quantity must be a positive integer." });
      return;
    }

    const cart = await Cart.findById(cartId);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    const cartItem = cart.items.id(itemId);

    if (!cartItem) {
      response.status(404).json({ message: "Cart item not found." });
      return;
    }

    cartItem.quantity = quantity;
    await cart.save();

    const populatedCart = await fetchCart(cartId);
    response.json({ cart: serializeCart(populatedCart) });
  } catch (error) {
    next(error);
  }
});

router.delete("/:cartId/items/:itemId", async (request, response, next) => {
  try {
    const { cartId, itemId } = request.params;

    if (!isValidObjectId(cartId) || !isValidObjectId(itemId)) {
      response.status(400).json({ message: "A valid cart item ID is required." });
      return;
    }

    const cart = await Cart.findById(cartId);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    const cartItem = cart.items.id(itemId);

    if (!cartItem) {
      response.status(404).json({ message: "Cart item not found." });
      return;
    }

    cartItem.deleteOne();
    await cart.save();

    const populatedCart = await fetchCart(cartId);
    response.json({ cart: serializeCart(populatedCart) });
  } catch (error) {
    next(error);
  }
});

router.delete("/:cartId/items", async (request, response, next) => {
  try {
    if (!isValidObjectId(request.params.cartId)) {
      response.status(400).json({ message: "A valid cart ID is required." });
      return;
    }

    const cart = await Cart.findById(request.params.cartId);

    if (!cart) {
      response.status(404).json({ message: "Cart not found." });
      return;
    }

    cart.items = [];
    await cart.save();

    const populatedCart = await fetchCart(request.params.cartId);
    response.json({ cart: serializeCart(populatedCart) });
  } catch (error) {
    next(error);
  }
});

export default router;
