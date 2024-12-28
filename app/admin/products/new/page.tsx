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
      setTitle("");
      setDescription("");
      setPrice("0");
      setImageUrl("");
      setDownloadLink("");
      setSuccess(true);
    } catch (err: unknown) {
      setError((err as Error).message);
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
        <div>
          <label className="block mb-1 font-semibold">Product Title</label>
          <input
            className="border p-2 w-full text-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            className="border p-2 w-full text-black"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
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
        <div>
          <label className="block mb-1 font-semibold">Image URL</label>
          <input
            className="border p-2 w-full text-black"
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://res.cloudinary.com/yourcloud/image/upload/..."
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Download Link</label>
          <input
            className="border p-2 w-full text-black"
            type="text"
            value={downloadLink}
            onChange={(e) => setDownloadLink(e.target.value)}
          />
        </div>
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
