import { Router } from "express";
import MenuItem from "../models/MenuItem.js";
import { serializeMenuItem } from "../utils/serializers.js";

const router = Router();

router.get("/", async (_request, response, next) => {
  try {
    const menuItems = await MenuItem.find().sort({ category: 1, name: 1 });
    response.json({ items: menuItems.map(serializeMenuItem) });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (request, response, next) => {
  try {
    const menuItem = await MenuItem.create(request.body);
    response.status(201).json({ item: serializeMenuItem(menuItem) });
  } catch (error) {
    next(error);
  }
});

router.put("/:menuItemId", async (request, response, next) => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(request.params.menuItemId, request.body, {
      new: true,
      runValidators: true,
    });

    if (!menuItem) {
      response.status(404).json({ message: "Menu item not found." });
      return;
    }

    response.json({ item: serializeMenuItem(menuItem) });
  } catch (error) {
    next(error);
  }
});

router.delete("/:menuItemId", async (request, response, next) => {
  try {
    const menuItem = await MenuItem.findByIdAndDelete(request.params.menuItemId);

    if (!menuItem) {
      response.status(404).json({ message: "Menu item not found." });
      return;
    }

    response.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
