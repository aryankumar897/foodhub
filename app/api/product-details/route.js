import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ProductSize from "@/model/productsize";

import ProductOption from "@/model/productoption";

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);

  const product_id = searchParams.get("product_id");


   console.log("product_id " ,product_id )

  if (!product_id) {
    return NextResponse.json(
      { err: "product_id parameter is required" },
      { status: 400 }
    );
  }

  try {
    const [sizes, options] = await Promise.all([
      ProductSize.find({ product_id }).sort({ createdAt: 1 }),
      ProductOption.find({ product_id }).sort({ createdAt: 1 }),
    ]);

 console.log("sizes" ,sizes)
 console.log("options" ,options)
    return NextResponse.json({
      sucess: true,
      sizes,
      options,
    });
  } catch (error) {
    return NextResponse.json(
      { err: "Failed to fetch product details" },
      { status: 500 }
    );
  }
}
