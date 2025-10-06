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

export async function POST(req) {
  try {
    const { userId, receiverId } = await req.json();

    await pusher.trigger("chat-channel", "typing", {
      userId,
      receiverId,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
