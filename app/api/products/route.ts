import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";
import { ADMIN_EMAILS } from "@/lib/constants";

/**
 * GET /api/products
 * Public: Fetch all products
 */
export async function GET() {
  try {
    await connectToDatabase();
    const products = await Product.find().populate("collectionIds");
    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Error fetching products:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/products
 * Admin: Create a new product
 */
export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await clerkClient.users.getUser(userId);
    if (
      !user.primaryEmailAddress ||
      !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const { title, description, price, downloadLink, imageUrl, collectionIds } = await req.json();

    if (!title || !price || !imageUrl) {
      return NextResponse.json(
        { error: "Title, price, and imageUrl are required fields" },
        { status: 400 }
      );
    }

    const newProduct = await Product.create({
      title,
      description,
      price,
      downloadLink,
      imageUrl,
      collectionIds: collectionIds || [],
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error: any) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
