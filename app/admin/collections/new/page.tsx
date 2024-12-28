"use client";

import { useState } from "react";

export default function NewCollectionPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch("/api/admin/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });
      if (!response.ok) {
        throw new Error("Failed to create collection");
      }
      // Optionally reset form or redirect
      setName("");
      setDescription("");
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Add New Collection</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && (
        <p className="text-green-600 mb-2">Collection created successfully!</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Collection Name</label>
          <input
            className="border p-2 w-full text-black"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            className="border p-2 w-full text-black"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Create Collection
        </button>
      </form>
    </div>
  );
}
