"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, useUser, UserButton } from "@clerk/nextjs";
import { ReactNode, useEffect, useState } from "react";
import {
  BarChart2,
  Package,
  ShoppingBag,
  Users,
  Settings,
} from "lucide-react"; // icons
import { ADMIN_EMAILS } from "@/lib/constants"; // e.g. ["admin@example.com"]

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { userId } = useAuth();
  const { user, isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      if (!isSignedIn) {
        router.push("/sign-in");
      } else {
        const email = user?.primaryEmailAddress?.emailAddress;
        if (email && ADMIN_EMAILS.includes(email)) {
          setIsAdmin(true);
        } else {
          // Not admin => redirect to homepage or show unauthorized
          router.push("/");
        }
      }
    }
  }, [isLoaded, isSignedIn, user, router]);

  if (!isLoaded) {
    return <p className="p-4 text-black">Loading...</p>;
  }
  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-white text-black">
      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-100 shadow-lg flex flex-col">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold">Admin Panel</h2>
          <UserButton afterSignOutUrl="/" />
        </div>

        <nav className="flex-grow p-4 space-y-2">
          <Link
            href="/admin"
            className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded"
          >
            <BarChart2 className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/admin/collections"
            className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded"
          >
            <Package className="w-5 h-5" />
            <span>Collections</span>
          </Link>
          <Link
            href="/admin/products"
            className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Products</span>
          </Link>
          <Link
            href="/admin/customers"
            className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded"
          >
            <Users className="w-5 h-5" />
            <span>Customers</span>
          </Link>
          <Link
            href="/admin/site-settings"
            className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded"
          >
            <Settings className="w-5 h-5" />
            <span>Site Settings</span>
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-grow p-6 text-black">{children}</main>
    </div>
  );
}
