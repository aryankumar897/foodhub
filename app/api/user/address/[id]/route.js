import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Address from "@/model/addresses";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

export async function PUT(req, context) {
  await dbConnect();

  const body = await req.json();

  try {
    const { _id, ...updateBody } = body;

    const updatedAddress = await Address.findByIdAndUpdate(
      context.params.id,
      updateBody,
      {
        new: true,
      }
    );

    console.log("updatedAddress ", updatedAddress);
    return NextResponse.json(updatedAddress);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function DELETE(req, context) {
  await dbConnect();

  const { id } = await context?.params;
  try {
    const deletedAddress = await Address.findByIdAndDelete(id);

    console.log("Address delting ", Address);
    return NextResponse.json(deletedAddress);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}

export async function GET(req, context) {
  await dbConnect();
  const { id } = await context?.params;

  try {
    const addresses = await Address.find({})

      .populate("user_id", "name  eamil")
      .populate("delivery_area_id")
      .sort({ createdAt: -1 });

    if (!addresses) {
      return NextResponse.json(
        { err: "addresses not  found" },
        { status: 404 }
      );
    }

    return NextResponse.json(addresses);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
