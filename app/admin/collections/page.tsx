"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CollectionsPage() {
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/collections");
        if (!res.ok) {
          throw new Error("Failed to fetch collections");
        }
        const data = await res.json();
        setCollections(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="text-black">Loading collections...</p>;
  if (error) return <p className="text-black">Error: {error}</p>;

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Manage Collections</h1>

      {/* "Add New Collection" Button */}
      <div className="mb-4">
        <Link
          href="/admin/collections/new"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Add New Collection
        </Link>
      </div>

      {/* Display existing collections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {collections.map((col) => (
          <div key={col._id} className="p-4 border rounded">
            <h2 className="font-semibold text-lg">{col.name}</h2>
            <p>{col.description}</p>
            {/* Buttons to edit / delete, etc. */}
          </div>
        ))}
      </div>
    </div>
  );
}
