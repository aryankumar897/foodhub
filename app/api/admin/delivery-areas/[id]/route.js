import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import DeliveryArea from "@/model/deliveryArea";




export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedDeliveryArea = await DeliveryArea.findByIdAndUpdate(
      context.params.id,
      updateBody,
      {
        new: true,
      }
    );

    return NextResponse.json(updatedDeliveryArea);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();

  const { id } = await context?.params;
  try {
    const deletedDeliveryArea = await DeliveryArea.findByIdAndDelete(id);

    console.log("deletedDeliveryArea", DeliveryArea);
    return NextResponse.json(deletedDeliveryArea);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();
  const { id } = await context?.params;

  try {
    const deliveryArea = await DeliveryArea.findById(id);

    if (!deliveryArea) {
      return NextResponse.json({ err: "deliveryArea  not  found" }, { status: 404 });
    }

    return NextResponse.json(deliveryArea);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
