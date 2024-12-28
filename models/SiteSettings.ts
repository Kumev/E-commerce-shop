// models/SiteSettings.ts
import { Schema, model, models } from "mongoose";

const SiteSettingsSchema = new Schema({
  bannerImageUrl: { type: String, default: "" },
  logoUrl: { type: String, default: "" },
  // Add more site-wide settings as needed
});

export default models.SiteSettings || model("SiteSettings", SiteSettingsSchema);
