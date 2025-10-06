import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Orders from "@/model/orders";

export async function DELETE(req, context) {
  await dbConnect();

  const { id } = await context?.params;
  try {
    const deletedorders = await Orders.findByIdAndDelete(id);

    console.log("deletedCategory", deletedorders);
    return NextResponse.json(deletedorders);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
