import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Pusher from "pusher";
import Chat from "@/model/chats";
const pusher = new Pusher({
  appId: process.env.APP_ID,
  key: process.env.KEY,
  secret: process.env.SECRET,
  useTLS: true, // optional, defaults to false
  cluster: process.env.CLUSTER, // if `host` is present, it will override the `cluster` option.
});

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const user_id = searchParams.get("user_id");

    const admin_id = searchParams.get("admin_id");

    const receiver_id = searchParams.get("receiver_id");
    let query = {};

    if (receiver_id) {
      query = {
        $or: [
          {
            sender_id: receiver_id,
          },

          {
            receiver_id: receiver_id,
          },
        ],
      };
    } else if (user_id && admin_id) {
      query = {
        $or: [
          {
            sender_id: user_id,
            receiver_id: admin_id,
          },

          {
            sender_id: admin_id,
            receiver_id: user_id,
          },
        ],
      };
    } else {
      return NextResponse.json({ error: "invalid parameter" }, { status: 400 });
    }

    const messages = await Chat.find(query).sort({ createdAt: 1 });

    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();

    const newMessage = await Chat.create(body);

    await pusher.trigger("chat-channel", "new-message", {
      message: newMessage,
    });


     console.log("newMessage" ,  newMessage)
    return NextResponse.json(newMessage);
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}
