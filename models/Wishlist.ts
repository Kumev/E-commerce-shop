import { Schema, model, models } from "mongoose";

const WishlistSchema = new Schema(
  {
    userId: { type: String, required: true }, // Clerk user ID
    products: [{ type: Schema.Types.ObjectId, ref: "Product" }],
  },
  { timestamps: true }
);

export default models.Wishlist || model("Wishlist", WishlistSchema);
