// app/dashboard/page.tsx
"use client";
import { useAuth } from "@clerk/nextjs";

export default function DashboardPage() {
  const { userId } = useAuth();
  if (!userId) {
    return <div>Please sign in to view your dashboard.</div>;
  }

  return (
    <div>
      <h1>Welcome to your Dashboard!</h1>
    </div>
  );
}

