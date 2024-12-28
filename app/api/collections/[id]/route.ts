import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Collection from "@/models/Collection";

/**
 * GET /api/collections/[id]
 * Fetch a single collection by ID
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const collection = await Collection.findById(params.id).populate("productIds");
    if (!collection) {
      return NextResponse.json({ error: "Collection not found" }, { status: 404 });
    }
    return NextResponse.json(collection);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
