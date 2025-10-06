import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import ReservationTime from "@/model/reservation-times";




// GET: Fetch all reservation times
export async function GET() {
  await dbConnect();

  try {
    const times = await ReservationTime.find({}).sort({ createdAt: -1 });
    return NextResponse.json(times);
  } catch (err) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
