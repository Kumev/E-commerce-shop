import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";
import { ADMIN_EMAILS } from "@/lib/constants";

/**
 * PUT /api/admin/products/[id]
 * Admin: Update a product by ID
 */
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Authenticate the user
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check admin permissions
    const user = await clerkClient.users.getUser(userId);
    if (
      !user.primaryEmailAddress ||
      !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Connect to the database
    await connectToDatabase();

    // Parse the request body
    const body = await req.json();
    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    // Update the product in the database
    const updatedProduct = await Product.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    }).populate("collectionIds");

    if (!updatedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error: any) {
    console.error("Error updating product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/products/[id]
 * Admin: Delete a product by ID
 */
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Authenticate the user
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check admin permissions
    const user = await clerkClient.users.getUser(userId);
    if (
      !user.primaryEmailAddress ||
      !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Connect to the database
    await connectToDatabase();

    // Delete the product from the database
    const deletedProduct = await Product.findByIdAndDelete(params.id);

    if (!deletedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product deleted successfully" }, { status: 200 });
  } catch (error: any) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
