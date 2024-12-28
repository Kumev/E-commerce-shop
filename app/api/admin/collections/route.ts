import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { connectToDatabase } from "@/lib/db";
import Collection from "@/models/Collection";
import { ADMIN_EMAILS } from "@/lib/constants";

/**
 * GET /api/admin/collections
 * Admin: List all collections
 */
export async function GET() {
  try {
    await connectToDatabase();
    const collections = await Collection.find();
    return NextResponse.json(collections);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

/**
 * POST /api/admin/collections
 * Admin: Create a new collection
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
    const { name, description, imageUrl, productIds } = await req.json();

    const newCollection = await Collection.create({
      name,
      description,
      imageUrl,
      productIds: productIds || [],
    });

    return NextResponse.json(newCollection, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
