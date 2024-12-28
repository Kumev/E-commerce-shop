// app/api/user/orders/route.ts
import { auth } from "@clerk/nextjs/server";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectToDatabase();
    // Find all orders for this user
    const orders = await Order.find({ userId }).populate("products.productId");
    // You could filter out or transform the data to only show
    // the downloadLink if the order is "completed"
    const transformed = orders.map((order) => ({
      ...order._doc,
      products: order.products.map((p: any) => ({
        ...p._doc,
        downloadLink:
          order.status === "completed" ? p.productId.downloadLink : null,
      })),
    }));
    return NextResponse.json(transformed);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
