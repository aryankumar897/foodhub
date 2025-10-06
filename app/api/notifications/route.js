import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Notification from "@/model/orderplacednotification";

export async function GET() {
  await dbConnect();

  try {
    const notifications = await Notification.find({
      seen: false,
    }).sort({ createdAt: -1 });

    return NextResponse.json(notifications);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
