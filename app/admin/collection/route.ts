import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node"; // Correctly import clerkClient
import { connectToDatabase } from "@/lib/db";
import Collection from "@/models/Collection";
import { ADMIN_EMAILS } from "@/lib/constants";



export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const user = await clerkClient.users.getUser(userId); // Use clerkClient correctly
    if (!user.primaryEmailAddress || !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)) {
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

export async function GET() {
  try {
    await connectToDatabase();
    const collections = await Collection.find().populate("productIds");
    return NextResponse.json(collections);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
