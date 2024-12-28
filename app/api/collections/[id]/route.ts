import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Collection from "@/models/Collection";

/**
 * GET /api/collections/[id]
 * Fetch a single collection by ID
 */
export async function GET(
  req: NextRequest,
  context: { params: { id: string } }
) {
  try {
    const { id } = context.params;

    await connectToDatabase();
    const collection = await Collection.findById(id).populate("productIds");

    if (!collection) {
      return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    }

    return NextResponse.json(collection);
  } catch (error: any) {
    console.error("Error fetching collection:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
