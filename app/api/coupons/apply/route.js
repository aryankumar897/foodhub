import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import Coupon from "@/model/coupon";

export async function POST(req) {
  try {
    await dbConnect();

    const { code } = await req.json();

    if (!code) {
      return NextResponse.json(
        { error: "coupon code  is required" },
        { status: 500 }
      );
    }

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      status: true,
    });

    if (!coupon) {
      return NextResponse.json(
        { error: "coupon not found  or inactive" },
        { status: 404 }
      );
    }

    if (coupon.expire_date < new Date()) {
      return NextResponse.json(
        { error: "coupon has expired" },
        { status: 404 }
      );
    }

    if (coupon.quantity <= coupon.used_count) {
      return NextResponse.json(
        { error: "coupon usage limit reached" },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      discount: coupon.discount,
      discount_type: coupon.discount_type,
      min_purchase_amount: coupon.min_purchase_amount,
    });
  } catch (error) {
    return NextResponse.json({ error: "server  error" }, { status: 500 });
  }
}
