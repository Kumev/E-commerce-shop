"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  imageUrl?: string;
}

export default function EditProductPage() {
  const { id } = useParams(); // Extract ID from route params dynamically
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    if (!id) return; // Prevent fetching if ID is missing

    (async () => {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data: Product = await res.json();
        setProduct(data);
        setTitle(data.title);
        setDescription(data.description);
        setPrice(data.price);
        setImageUrl(data.imageUrl || "");
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, price, imageUrl }),
      });
      if (!res.ok) throw new Error("Failed to update product");
      router.push("/admin/products");
    } catch (err: unknown) {
      if (err instanceof Error) alert(`Error: ${err.message}`);
    }
  }

  if (loading) return <p className="text-black">Loading product...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block font-semibold">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-2"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full border p-2"
            required
          />
        </div>
        <div>
          <label className="block font-semibold">Image URL</label>
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border p-2"
          />
          <p className="text-sm text-gray-500">
            Paste a Cloudinary URL or other image link.
          </p>
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
}
