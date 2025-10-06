import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Orders from "@/model/orders";

export async function PUT(req, { params }) {
  await dbConnect();

  const { id } = params;

  try {
    const { payment_status, order_status } = await req.json();

    const updatedOrder = await Orders.findByIdAndUpdate(
      id,
      {
        payment_status,
        order_status,
      },

      { new: true }
    );

    if (!updatedOrder) {
      return NextResponse.json({
        success: false,
        message: "order not  found",
      });
    }


     console.log("updatedOrder"  ,updatedOrder)
    return NextResponse.json({
      success: true,
      data: updatedOrder,
    });
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
