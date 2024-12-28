"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/products");
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await res.json();
        setProducts(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleDelete(productId: string) {
    if (confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`/api/admin/products/${productId}`, {
          method: "DELETE",
        });
        if (!res.ok) {
          throw new Error("Failed to delete product");
        }
        // Update the product list after deletion
        setProducts((prev) => prev.filter((prod) => prod._id !== productId));
      } catch (err: any) {
        alert(`Error: ${err.message}`);
      }
    }
  }

  if (loading) return <p className="text-black">Loading products...</p>;
  if (error) return <p className="text-black">Error: {error}</p>;

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>

      {/* "Add New Product" Button */}
      <div className="mb-4">
        <Link
          href="/admin/products/new"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add New Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((prod) => (
          <div key={prod._id} className="p-4 border rounded">
            <h2 className="font-semibold text-lg">{prod.title}</h2>
            <p>{prod.description}</p>
            <p>Price: ${prod.price}</p>

            {/* Buttons to edit / delete */}
            <div className="flex justify-between mt-2">
              <Link
                href={`/admin/products/${prod._id}`}
                className="px-4 py-2 bg-green-500 text-white rounded"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(prod._id)}
                className="px-4 py-2 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
