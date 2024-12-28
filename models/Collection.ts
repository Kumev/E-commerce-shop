import { Schema, model, models } from "mongoose";

const CollectionSchema = new Schema(
  {
    name: { type: String, required: true, index: true }, // Index for faster lookups
    description: { type: String, default: "" },
    productIds: [{ type: Schema.Types.ObjectId, ref: "Product" }], // References Product model
    imageUrl: { type: String, validate: { validator: (v: string) => /^https?:\/\/.+/.test(v), message: "Invalid URL" } },
  },
  { timestamps: true }
);

export default models.Collection || model("Collection", CollectionSchema);
