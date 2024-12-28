// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Product from '@/models/Product';
import { connectToDatabase } from '@/lib/db';

export async function GET(req: NextRequest, { params }: any) {
  try {
    await connectToDatabase();
    const product = await Product.findById(params.id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: any) {
  try {
    await connectToDatabase();
    const data = await req.json();
    const updatedProduct = await Product.findByIdAndUpdate(params.id, data, {
      new: true,
    });
    return NextResponse.json(updatedProduct);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: any) {
  try {
    await connectToDatabase();
    const deletedProduct = await Product.findByIdAndDelete(params.id);
    return NextResponse.json(deletedProduct);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
