import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ProductOption from "@/model/productoption";

export async function GET(req) {
  await dbConnect();

 const { searchParams } = new URL(req.url);

  const  product_id = searchParams.get("product_id");

  try {
    const options = await  ProductOption.find({ product_id }).sort({ createdAt: -1 });

    return NextResponse.json(options);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  try {
    const newOption = await ProductOption.create(body);

    return NextResponse.json(newOption);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}




export async function DELETE(req) {
  await dbConnect();

  const { id } = await req.json();

  try {
    await ProductOption.findByIdAndDelete(id);

    return NextResponse.json({ sucess: true });
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
