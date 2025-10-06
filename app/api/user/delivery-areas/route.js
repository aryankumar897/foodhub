import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import DeliveryArea from "@/model/deliveryArea";

export async function GET() {
  await dbConnect();

  try {
    const areas = await DeliveryArea.find({}).sort({ createdAt: -1 });

    return NextResponse.json(areas);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
