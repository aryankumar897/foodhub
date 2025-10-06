import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Product from "@/model/product";



export async function GET() {
  await dbConnect();

  try {
    const products = await Product.find({})
      .populate("category_id", "name slug")
      .sort({ createdAt: -1 });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
