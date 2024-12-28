"use client";

import { useState } from "react";

export default function NewProductPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<string>("0");
  const [imageUrl, setImageUrl] = useState("");
  const [downloadLink, setDownloadLink] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      // Prepare POST body
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          price: Number(price),
          imageUrl,
          downloadLink,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to create product");
      }
      // Clear fields / show success
      setTitle("");
      setDescription("");
      setPrice("0");
      setImageUrl("");
      setDownloadLink("");
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Add New Product</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && (
        <p className="text-green-600 mb-2">Product created successfully!</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Field */}
        <div>
          <label className="block mb-1 font-semibold">Product Title</label>
          <input
            className="border p-2 w-full text-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Description Field */}
        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            className="border p-2 w-full text-black"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Price Field */}
        <div>
          <label className="block mb-1 font-semibold">Price</label>
          <input
            className="border p-2 w-full text-black"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        {/* Image URL Field */}
        <div>
          <label className="block mb-1 font-semibold">Image URL</label>
          <input
            className="border p-2 w-full text-black"
            type="text"
            placeholder="https://res.cloudinary.com/yourcloud/image/upload/..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <p className="text-sm text-gray-500">
            Paste a Cloudinary URL or other image link.
          </p>
        </div>

        {/* Download Link Field */}
        <div>
          <label className="block mb-1 font-semibold">Download Link</label>
          <input
            className="border p-2 w-full text-black"
            type="text"
            placeholder="https://example.com/digital-file.zip"
            value={downloadLink}
            onChange={(e) => setDownloadLink(e.target.value)}
          />
          <p className="text-sm text-gray-500">
            This link is only shown to the user after checkout if it’s a digital
            product.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Create Product
        </button>
      </form>
    </div>
  );
}
