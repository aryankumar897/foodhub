import Notification from "@/model/orderplacednotification";
import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Pusher from "pusher";

const pusher = new Pusher({
  appId: process.env.APP_ID,
  key: process.env.KEY,
  secret: process.env.SECRET,
  useTLS: true, // optional, defaults to false
  cluster: process.env.CLUSTER, // if `host` is present, it will override the `cluster` option.
});

export async function PUT(req, { params }) {
  await dbConnect();

  const { id } = await params;

  try {
    const notification = await Notification.findByIdAndUpdate(
      id,

      { $set: { seen: true } },
      { new: true }
    );
    if (!notification) {
      return NextResponse.json(
        { error: "Notifications not found" },
        { status: 404 }
      );
    }

    await pusher.trigger("notifications", "notification-read", {
      notificationId: id,
    });

    console.log("mark ad reads", notification);
    return NextResponse.json(notification);
  } catch (error) {
    console.log("error", error);
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
