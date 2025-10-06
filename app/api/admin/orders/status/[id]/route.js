import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import DeliveryArea from "@/model/deliveryArea";
import Orders from "@/model/orders";
import OrderItem from "@/model/orderItem";

import Address from "@/model/addresses";

export async function GET(req, { params }) {
  await dbConnect();

  const { id } = params;

  try {
    const order = await Orders.findById(id)
      .populate({
        path: "user_id",
        select: "name email phone",
      })
      .lean();

    if (!order) {
      return NextResponse.json({ err: "order not  found" }, { status: 404 });
    }

    let addressDetails = await Address.findById(order.address)
      .populate({
        path: "delivery_area_id",
        select: "name delivery_charge",
      })
      .lean();

    const orderItems = await OrderItem.find({
      order_id: id,
    })
      .populate({
        path: "product_id",
        select: "title thumbnail slug price variants",
      })
      .lean();

    const responseData = {
      order: {
        ...order,
        addressDetails: addressDetails
          ? {
              ...addressDetails,

              fullName: `${addressDetails.first_name} ${
                addressDetails.last_name || ""
              }`.trim(),
              deliveryArea: addressDetails.delivery_area_id,
            }
          : null,

        contactPhone: addressDetails?.phone || order.user_id?.phone || null,

        contactEmail: addressDetails?.email || order.user_id?.email || null,
      },

      orderItems: orderItems.map((item) => ({
        ...item,
        product_size: item.product_size || null,
        product_option: item.product_option || null,

        lineTotal: (item.unit_price * item.qty).toFixed(2),

        variant:
          item.product_id?.variants?.find(
            (v) => v.size === item.product_size?.size
          ) || null,
      })),
    };

    console.log("order deatils", JSON.stringify({ responseData }, null, 4));
    return NextResponse.json(responseData);
  } catch (error) {
    return NextResponse.json({ err: err.message }, { status: 500 });
  }
}
