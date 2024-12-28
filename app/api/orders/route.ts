// app/api/orders/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";

export async function POST(req: NextRequest) {
  // E.g. user clicks "checkout" => we create an Order
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    const { products, totalAmount } = await req.json();

    const newOrder = await Order.create({
      userId,
      products, // array of { productId, quantity }
      totalAmount,
      status: "completed", // or "pending"
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  // Possibly only admins or the user themselves should see orders
  try {
    await connectToDatabase();
    const orders = await Order.find().populate("products.productId");
    return NextResponse.json(orders);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
