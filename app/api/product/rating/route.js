import connectDB from "@/config/db";
import Product from "@/models/product";
import User from "@/models/user";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const authObj = getAuth(request);
    let { userId } = authObj;

    if (!userId) {
      userId = request.headers.get("x-user-id");
    }

    if (!userId) {
      return NextResponse.json({ success: false, message: "Unauthorized. Please login to rate." }, { status: 401 });
    }

    const { productId, rating, review, userName: bodyUserName, userImage: bodyUserImage } = await request.json();

    if (!productId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ success: false, message: "Invalid rating data" }, { status: 400 });
    }

    await connectDB();

    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json({ success: false, message: "Product not found" }, { status: 404 });
    }

    const user = await User.findById(userId).lean();
    const userName = user?.name || bodyUserName || "Anonymous User";
    const userImage = user?.imageUrl || bodyUserImage || "";

    if (!product.ratings) {
      product.ratings = [];
    }

    const existingRatingIndex = product.ratings.findIndex((r) => r.userId === userId);

    if (existingRatingIndex > -1) {
      product.ratings[existingRatingIndex].rating = Number(rating);
      product.ratings[existingRatingIndex].review = review || "";
      product.ratings[existingRatingIndex].userName = userName;
      product.ratings[existingRatingIndex].userImage = userImage;
      product.ratings[existingRatingIndex].createdAt = new Date();
      product.markModified('ratings');
    } else {
      product.ratings.push({
        userId,
        userName,
        userImage,
        rating: Number(rating),
        review: review || "",
        createdAt: new Date(),
      });
    }

    const totalScore = product.ratings.reduce((sum, item) => sum + item.rating, 0);
    product.numRatings = product.ratings.length;
    product.avgRating = Math.round((totalScore / product.numRatings) * 10) / 10;

    await product.save();

    return NextResponse.json({
      success: true,
      message: "Rating submitted successfully!",
      product,
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

