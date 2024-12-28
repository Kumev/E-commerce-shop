// app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Product from '@/models/Product';
import { connectToDatabase } from '@/lib/db';

export async function GET() {
  try {
    await connectToDatabase();
    const products = await Product.find();
    return NextResponse.json(products);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();
    const { name, description, price, imageUrl, category } = await req.json();
    const newProduct = await Product.create({ name, description, price, imageUrl, category });
    return NextResponse.json(newProduct);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

