import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/clerk-sdk-node";
import { connectToDatabase } from "@/lib/db";
import { ADMIN_EMAILS } from "@/lib/constants";
// import your Customer model if needed

export async function GET(req: NextRequest) {
  // Must await the 'auth()' call
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // You might check admin status with clerkClient too
    const user = await clerkClient.users.getUser(userId);
    if (
      !user.primaryEmailAddress ||
      !ADMIN_EMAILS.includes(user.primaryEmailAddress.emailAddress)
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    // Real DB query or dummy data
    const customers = [
      { _id: "user1", email: "jane@example.com" },
      { _id: "user2", email: "john@example.com" },
    ];
    return NextResponse.json(customers);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
