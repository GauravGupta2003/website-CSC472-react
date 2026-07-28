import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    menuItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MenuItem",
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    _id: false,
  },
);

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    orderMethod: {
      type: String,
      enum: ["pickup", "delivery"],
      required: true,
    },
    paymentLast4: {
      type: String,
      required: true,
      match: /^\d{4}$/,
    },
    expiryDate: {
      type: String,
      required: true,
      trim: true,
    },
    deliveryAddress: {
      streetAddress: String,
      city: String,
      zipCode: String,
    },
    deliveryNotes: {
      type: String,
      trim: true,
      default: "",
    },
    items: {
      type: [orderItemSchema],
      required: true,
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ["placed", "preparing", "completed", "cancelled"],
      default: "placed",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Order", orderSchema);
