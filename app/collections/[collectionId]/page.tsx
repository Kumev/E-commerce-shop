"use client";

import { useEffect, useState } from "react";

export default function CollectionPage({ params }: { params: { collectionId: string } }) {
  const [collection, setCollection] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/collections/${params.collectionId}`);
        if (!res.ok) throw new Error("Failed to fetch collection");
        const data = await res.json();
        setCollection(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [params.collectionId]);

  if (loading) return <p>Loading collection...</p>;
  if (!collection) return <p>Collection not found.</p>;

  return (
    <div>
      <h1>{collection.name}</h1>
      <p>{collection.description}</p>
      <div>
        {collection.productIds?.map((product: any) => (
          <div key={product._id}>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
