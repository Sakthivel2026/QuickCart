import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    userName: { type: String, default: "Anonymous" },
    userImage: { type: String, default: "" },
    rating: { type: Number, required: true, min: 1, max: 5 },
    review: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
    userId: { type: String, required: true, ref: "User", index: true},
    name: { type: String, required: true },
    description: { type: String, required: true },
    price : { type: Number, required: true },
    offerPrice: { type: Number,required: true},
    image : { type: Array, required: true},
    category: { type: String, required: true, index: true },
    data: { type: Number, required: true },
    ratings: [ratingSchema],
    avgRating: { type: Number, default: 0 },
    numRatings: { type: Number, default: 0 }
})

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

export default Product;