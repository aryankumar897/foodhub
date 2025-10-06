import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import ProductSize from "@/model/productsize";

import ProductOption from "@/model/productoption";

import Product from "@/model/product";
import Cart from "@/model/cart";

import { getServerSession } from "next-auth/next";

import { authOptions } from "@/utils/authOptions";

export async function PUT(req, context) {
  await dbConnect();

  const session = await getServerSession(authOptions);

  if (!session || !session.user._id) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const userId = session.user._id;

  const { id: cartId } = context.params;

  const { quantity } = await req.json();

  if (!cartId || typeof quantity !== "number" || quantity < 1) {
    return NextResponse.json(
      { error: "invalid cartId  or quantity" },
      { status: 400 }
    );
  }

  try {
    const cartItem = await Cart.findOne({ _id: cartId, userId });

    if (!cartItem) {
      return NextResponse.json(
        { error: "cart item  not   found" },
        { status: 400 }
      );
    }

    const product = await Product.findById(cartItem.productId);

    if (!product) {
      return NextResponse.json(
        { error: "product  not   found" },
        { status: 400 }
      );
    }

    let basePrice = product.price;

    let sizePrice = 0;

    if (cartItem.sizeId) {
      const size = await ProductSize.findById(cartItem.sizeId);

      if (size) sizePrice = size.price;
    }

    let optionsTotal = 0;

    if (cartItem.optionIds?.length > 0) {
      const options = await ProductOption.find({
        _id: {
          $in: cartItem.optionIds,
        },
      });

      optionsTotal = options.reduce((sum, opt) => {
        const price = opt.price || 0;
        return sum + price;
      }, 0);
    }

    const totalPrice = (basePrice + sizePrice + optionsTotal) * quantity;

    cartItem.quantity = quantity;

    cartItem.totalPrice = totalPrice;

    await cartItem.save();

    return NextResponse.json({ sucess: true, cartItem });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
