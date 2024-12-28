"use client";

import { useState, useEffect } from "react";

export default function SiteSettingsPage() {
  const [settings, setSettings] = useState<any>({});
  const [bannerImageUrl, setBannerImageUrl] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/site-settings");
        if (!res.ok) throw new Error("Failed to fetch site settings");
        const data = await res.json();
        setSettings(data);
        setBannerImageUrl(data.bannerImageUrl || "");
      } catch (err: any) {
        setError(err.message);
      }
    })();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch("/api/admin/site-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bannerImageUrl }),
      });

      if (!response.ok) throw new Error("Failed to update site settings");
      setSuccess(true);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Site Settings</h1>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && <p className="text-green-500 mb-2">Settings updated successfully!</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Banner Image URL</label>
          <input
            type="text"
            className="border p-2 w-full text-black"
            value={bannerImageUrl}
            onChange={(e) => setBannerImageUrl(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
