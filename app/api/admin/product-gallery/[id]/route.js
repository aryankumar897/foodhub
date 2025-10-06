import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ProductGallery from "@/model/productgallery";

export async function DELETE(req, { params }) {
  await dbConnect();
  const { id } =await  params;

   console.log("id" , id)
  try {
    await ProductGallery.findByIdAndDelete(id);

    return NextResponse.json({ suceess: true });
  } catch (error) {


      console.log("deleting error" , error)
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
