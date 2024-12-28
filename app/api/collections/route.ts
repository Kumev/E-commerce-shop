import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Collection from "@/models/Collection";

/**
 * GET /api/collections
 * Public: List all collections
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
