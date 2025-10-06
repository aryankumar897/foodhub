import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Cart from "@/model/cart";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

export async function DELETE(req, context) {
  await dbConnect();

  const session = await getServerSession(authOptions);

  if (!session || !session.user._id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { id: cartId } = await context?.params;
  const userId = session.user._id;

  try {
    if (!cartId) {
      return NextResponse.json({ error: "missing cartId" }, { status: 400 });
    }

    const cart = await Cart.deleteOne({
      _id: cartId,
      userId: userId,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
