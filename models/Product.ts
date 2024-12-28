import { Schema, model, models } from "mongoose";

/**
 * Product Schema
 * - title: Name of the product (required)
 * - description: Info about the product
 * - price: The cost of the product (required)
 * - imageUrls: An array of Cloudinary (or other) image URLs
 * - downloadLink: For digital items (shown after purchase)
 * - collectionIds: References to Collection docs (a product can belong to multiple collections)
 */
const ProductSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },

    // Supports multiple images. If you only want one image,
    // you can store it as imageUrls: [singleUrl].
    imageUrls: [
      {
        type: String, // each element is a URL string
      },
    ],

    // For digital products, store a link to the downloadable file/content,
    // which is only visible after checkout is completed.
    downloadLink: { type: String },

    // Many-to-many relationship with collections
    collectionIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "Collection",
      },
    ],
  },
  { timestamps: true }
);

export default models.Product || model("Product", ProductSchema);
