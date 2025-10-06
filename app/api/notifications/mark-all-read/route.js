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

export async function PUT(req) {
  await dbConnect();

  try {
    const notification = await Notification.updateMany(
      { seen: false },

      { $set: { seen: true } }
    );
    if (!notification) {
      return NextResponse.json(
        { error: "Notifications not found" },
        { status: 404 }
      );
    }

    await pusher.trigger("notifications", "notifications-read", {});

    console.log("mark all  reads", notification);
    return NextResponse.json(notification);
  } catch (error) {
    console.log("error", error);
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
