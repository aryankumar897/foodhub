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

export async function POST(req) {
  await dbConnect();

  const body = await req.json();

  const {
    area_name,
    min_delivery_time,
    max_delivery_time,
    delivery_fee,
    status = true,
  } = body;

 console.log("delivery areas" ,  body)



  try {
    const area = await DeliveryArea.create({
      area_name,
      min_delivery_time,
      max_delivery_time,
      delivery_fee,
      status,
    });



 console.log("delivery areas  saved" ,  area)

    return NextResponse.json(area);
  } catch (error) {

     console.log("error" ,  error)
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
