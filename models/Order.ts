import { Schema, model, models } from "mongoose";

const OrderSchema = new Schema(
  {
    userId: { type: String, required: true }, // Clerk user ID
    // For digital products, we just store references to the product
    // plus the quantity, etc. After "checkout" we consider them "purchased."
    products: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, default: 1 },
      },
    ],
    // If you want to store total price, etc.
    totalAmount: { type: Number, default: 0 },
    // Store the order status
    status: { type: String, default: "pending" }, // "pending", "completed", etc.
  },
  { timestamps: true }
);

export default models.Order || model("Order", OrderSchema);
