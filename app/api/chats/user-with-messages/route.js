import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/utils/dbConnect";
import User from "@/model/user";

import Chat from "@/model/chats";

const ADMIN_USER_ID = "6887bdada574d24078fcb740";






export async function GET() {
  await dbConnect();

  try {
    const adminId = new mongoose.Types.ObjectId(ADMIN_USER_ID);

    const chats = await Chat.aggregate([
      { $match: { receiver_id: adminId } },
      {
        $lookup: {
          from: "users",
          localField: "sender_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$sender_id",
          user: { $first: "$user" },
          lastMessageDoc: { $first: "$$ROOT" },
          unreadCount: {
            $sum: {
              $cond: [{ $eq: ["$seen", false] }, 1, 0],
            },
          },
        },
      },
      { $sort: { "lastMessageDoc.createdAt": -1 } },
      {
        $project: {
          _id: "$user._id",
          name: "$user.name",
          image: "$user.image",
          lastMessage: {
            message: "$lastMessageDoc.message",
            createdAt: "$lastMessageDoc.createdAt",
          },
          unreadCount: 1,
        },
      },
    ]);

    const users = chats.map((chat) => ({
      _id: chat._id,
      name: chat.name,
      image: chat.image,
      lastMessage: chat.lastMessage,
    }));

    const unreadCounts = chats.reduce((acc, chat) => {
      acc[chat._id.toString()] = chat.unreadCount;
      return acc;
    }, {});


    console.log(JSON.stringify({users}, null,4))
    console.log("use has messages", { users, unreadCounts });
    return NextResponse.json({ users, unreadCounts });
  } catch (error) {
    return NextResponse.json({ err: error.message }, { status: 500 });
  }
}












// export async function GET() {
//   await dbConnect();

//   try {
//     const adminId = new mongoose.Types.ObjectId(ADMIN_USER_ID);

//     const chats = await Chat.aggregate([
//       {
//         $match: {
//           receiver_id: adminId,
//         },
//       },

//       {
//         $lookup: {
//           from: "users",
//           localField: "sender_id",
//           foreignField: "_id",
//           as: "user",
//         },
//       },

//       {
//         $unwind: "$user",
//       },
//       {
//         $group: {
//           _id: "$sender_id",

//           user: { $first: "$user" },

//           lastMessage: { $last: "$ROOT" },

//           unreadCount: {
//             $sum: {
//               $cond: [
//                 {
//                   $eq: ["$seen", false],
//                 },
//                 1,
//                 0,
//               ],
//             },
//           },
//         },
//       },

//       {
//         $sort: { "lastMessage.createdAt": -1 },
//       },

//       {
//         $project: {
//           _id: "$user._id",
//           name: "$user.name",
//           image: "$user.image",

//           lastMessage: {
//             message: "$lastMessage.message",
//             createdAt: "$lastMessage.createdAt",
//           },
//           unreadCount: 1,
//         },
//       },
//     ]);

//     const users = chats.map((chat) => ({
//       _id: chat._id,
//       name: chat.name,
//       image: chat.image,
//       lastMessage: chat.lastMessage,
//     }));

//     const unreadCounts = chats.reduce((acc, chat) => {
//       acc[chat._id.toString()] = chat.unreadCount;
//       return acc;
//     }, {});



//      console.log("use  has mesages" ,{ users, unreadCounts } )
//     return NextResponse.json({ users, unreadCounts });
//   } catch (error) {
//     return NextResponse.json({ err: error.message }, { status: 500 });
//   }
// }
