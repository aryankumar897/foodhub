import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ProductSize from "@/model/productsize";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);

  const  product_id = searchParams.get("product_id");

  try {
    const sizes = await ProductSize.find({ product_id }).sort({
      createdAt: -1,
    });

    return NextResponse.json(sizes);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();


   console.log(" product size data" ,  body)


 
  try {
    const newSize = await ProductSize.create(body);

    return NextResponse.json(newSize);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}



export async function DELETE(req) {
  await dbConnect();

  const { id } = await req.json();

  try {
    await ProductSize.findByIdAndDelete(id);

     console.log("successfully delete")
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
