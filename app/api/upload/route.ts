// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as Blob;

    // Convert Blob to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary
    const uploadRes = await cloudinary.uploader.upload_stream(
      {
        folder: 'my-ecommerce-products',
      },
      (error, result) => {
        if (error) {
          throw new Error(error.message);
        }
        return result;
      }
    );

    // Because we're using upload_stream, we need to write the buffer to the stream
    uploadRes.end(buffer);

    return NextResponse.json({ message: 'File uploaded successfully' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
