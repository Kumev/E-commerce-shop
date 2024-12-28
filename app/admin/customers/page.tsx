"use client";

import { useEffect, useState } from "react";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/customers");
        if (!res.ok) {
          throw new Error("Failed to fetch customers");
        }
        const data = await res.json();
        setCustomers(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return <p className="text-black">Loading customers...</p>;
  }

  if (error) {
    return <p className="text-black">Error: {error}</p>;
  }

  return (
    <div className="text-black">
      <h1 className="text-2xl font-bold mb-4">Customers</h1>
      <div className="space-y-2">
        {customers.map((cust) => (
          <div key={cust._id} className="p-4 border rounded">
            <p className="font-semibold">Email: {cust.email}</p>
            {/* Show any other user info you track, e.g. name, createdAt, etc. */}
          </div>
        ))}
      </div>
    </div>
  );
}
