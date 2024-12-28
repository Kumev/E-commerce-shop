"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth, useUser } from "@clerk/nextjs";
import { ADMIN_EMAILS } from "@/lib/constants";

// Fetch collections
async function fetchCollections() {
  const res = await fetch("/api/collections");
  if (!res.ok) throw new Error("Failed to fetch collections");
  return res.json();
}

// Fetch products
async function fetchProducts() {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

// Fetch site settings (for banner, etc.)
async function fetchSiteSettings() {
  const res = await fetch("/api/admin/site-settings");
  if (!res.ok) return null;
  return res.json();
}

export default function HomePage() {
  const { userId } = useAuth();
  const { user, isSignedIn, isLoaded } = useUser();

  const [collections, setCollections] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [bannerImageUrl, setBannerImageUrl] = useState("");
  const [loadingCollections, setLoadingCollections] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const isAdmin =
    isLoaded &&
    isSignedIn &&
    user?.primaryEmailAddress &&
    ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchCollections();
        setCollections(data);
      } catch (err) {
        console.error("Error fetching collections:", err);
      } finally {
        setLoadingCollections(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoadingProducts(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const settings = await fetchSiteSettings();
        if (settings) {
          setBannerImageUrl(settings.bannerImageUrl || "");
        }
      } catch (err) {
        console.error("Failed to fetch site settings", err);
      }
    })();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <nav className="container mx-auto px-4 py-2 flex items-center justify-between">
          {/* Left side: Logo */}
          <div className="flex items-center space-x-2">
            <Image
              src="/store-logo.png"
              alt="Store Logo"
              width={50}
              height={50}
              className="object-contain"
            />
            <span className="text-xl font-bold text-black">Book Store</span>
          </div>
          {/* Right side: Cart, Wishlist, Account */}
          <div className="flex items-center space-x-4">
            <Link href="/cart">
              <span className="cursor-pointer hover:text-blue-500 text-black">Cart</span>
            </Link>
            <Link href="/wishlist">
              <span className="cursor-pointer hover:text-blue-500 text-black">Wishlist</span>
            </Link>
            <Link href={userId ? "/dashboard" : "/sign-in"}>
              <span className="cursor-pointer hover:text-blue-500 text-black">
                {userId ? "Account" : "Sign In"}
              </span>
            </Link>
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow">
        {/* Banner */}
        <section className="w-full h-64 mb-8">
          {bannerImageUrl ? (
            <img
              src={bannerImageUrl}
              alt="Site Banner"
              className="w-full h-64 object-cover"
            />
          ) : (
            <div className="bg-gray-300 w-full h-64 flex items-center justify-center">
              <p>No banner image set</p>
            </div>
          )}
        </section>

        {/* Collections Section */}
        <section className="container mx-auto px-4 mb-8">
          <h3 className="text-2xl font-bold mb-4">Collections</h3>
          {loadingCollections ? (
            <p>Loading collections...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {collections.map((collection) => (
                <div key={collection._id} className="p-4 border rounded">
                  <h4 className="text-xl font-semibold">{collection.name}</h4>
                  <p className="text-gray-600">{collection.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Products Section */}
        <section className="container mx-auto px-4 mb-8">
          <h3 className="text-2xl font-bold mb-4">Products</h3>
          {loadingProducts ? (
            <p>Loading products...</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((product) => (
                <div key={product._id} className="p-4 border rounded flex flex-col">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrls}
                      alt={product.title}
                      className="object-cover w-full h-48 mb-2"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                      <p className="text-gray-500">No Image Available</p>
                    </div>
                  )}
                  <h4 className="text-lg font-medium">{product.title}</h4>
                  <p className="font-bold mb-2">${product.price}</p>
                  <button className="bg-blue-500 text-white py-1 px-2 rounded hover:bg-blue-600">
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-100 py-4">
        <div className="container mx-auto px-4 flex justify-between">
          <p className="text-gray-600">© {new Date().getFullYear()} Book Store</p>
          {isAdmin && (
            <Link href="/admin">
              <span className="underline text-blue-600 cursor-pointer">Go to Admin Panel</span>
            </Link>
          )}
        </div>
      </footer>
    </div>
  );
}
