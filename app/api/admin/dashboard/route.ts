// app/api/admin/dashboard/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "@/lib/db";
// import your models if needed (Orders, Users, etc.)

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();

    // Example (dummy) totals or real DB queries:
    const totalRevenue = 12345; 
    const totalOrders = 67;
    const totalCustomers = 42;

    // Numeric month fields: 1 = Jan, 2 = Feb, etc.
    // This matches what the front-end transform function expects
    const monthlySales = [
      { month: 1, sales: 500 },   // January
      { month: 2, sales: 1200 }, // February
      { month: 3, sales: 800 },  // March
      { month: 4, sales: 450 },  // April
      { month: 5, sales: 1500 }, // May
      { month: 6, sales: 900 },  // June
      { month: 7, sales: 300 },  // July
      { month: 8, sales: 1000 }, // August
      { month: 9, sales: 700 },  // September
      { month: 10, sales: 1700 },// October
      { month: 11, sales: 0 },   // November (no sales)
      { month: 12, sales: 2100 },// December
    ];

    return NextResponse.json({
      totalRevenue,
      totalOrders,
      totalCustomers,
      monthlySales,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
