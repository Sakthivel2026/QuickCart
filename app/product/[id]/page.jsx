"use client"
import { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useParams } from "next/navigation";
import Loading from "@/components/Loading";
import { useAppContext } from "@/context/AppContext";
import React from "react";
import { useUser, useAuth } from "@clerk/nextjs";
import axios from "axios";
import toast from "react-hot-toast";

const Product = () => {

    const { id } = useParams();
    const { user } = useUser();
    const { getToken } = useAuth();

    const { products, router, addToCart, currency, fetchProductData: fetchAllProducts } = useAppContext();

    const [mainImage, setMainImage] = useState(null);
    const [productData, setProductData] = useState(null);

    // Rating state
    const [selectedRating, setSelectedRating] = useState(5);
    const [hoverRating, setHoverRating] = useState(0);
    const [reviewText, setReviewText] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchProductData = async () => {
        const product = products.find(product => product._id === id);
        setProductData(product);

        // Pre-fill user's existing rating if available
        if (product && product.ratings && user) {
            const existing = product.ratings.find(r => r.userId === user.id);
            if (existing) {
                setSelectedRating(existing.rating);
                setReviewText(existing.review || "");
            }
        }
    }

    useEffect(() => {
        fetchProductData();
    }, [id, products, user])

    const handleRatingSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please sign in to rate this product.");
            return;
        }

        if (selectedRating < 1 || selectedRating > 5) {
            toast.error("Please select a rating between 1 and 5 stars.");
            return;
        }

        try {
            setIsSubmitting(true);
            const token = await getToken();
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'x-user-id': user.id
                }
            };

            const userName = user.fullName || user.firstName || user.username || "Customer";
            const userImage = user.imageUrl || "";

            const { data } = await axios.post('/api/product/rating', {
                productId: productData._id,
                rating: selectedRating,
                review: reviewText,
                userName,
                userImage
            }, config);

            if (data.success) {
                toast.success(data.message || "Rating submitted successfully!");
                if (data.product) {
                    setProductData(data.product);
                }
                await fetchAllProducts();
            } else {
                toast.error(data.message || "Failed to submit rating.");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || "An error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const avgRating = productData?.avgRating ?? 4.5;
    const numRatings = productData?.numRatings ?? (productData?.ratings ? productData.ratings.length : 0);

    return productData ? (<>
        <Navbar />
        <div className="px-6 md:px-16 lg:px-32 pt-14 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="px-5 lg:px-16 xl:px-20">
                    <div className="rounded-lg overflow-hidden bg-gray-500/10 mb-4">
                        <Image
                            src={mainImage || productData.image[0]}
                            alt={productData.name}
                            className="w-full h-auto object-cover mix-blend-multiply"
                            width={1280}
                            height={720}
                        />
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {productData.image.map((image, index) => (
                            <div
                                key={index}
                                onClick={() => setMainImage(image)}
                                className="cursor-pointer rounded-lg overflow-hidden bg-gray-500/10"
                            >
                                <Image
                                    src={image}
                                    alt="thumb"
                                    className="w-full h-auto object-cover mix-blend-multiply"
                                    width={1280}
                                    height={720}
                                />
                            </div>

                        ))}
                    </div>
                </div>

                <div className="flex flex-col">
                    <h1 className="text-3xl font-medium text-gray-800/90 mb-4">
                        {productData.name}
                    </h1>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Image
                                    key={index}
                                    className="h-4 w-4"
                                    src={index < Math.floor(avgRating) ? assets.star_icon : assets.star_dull_icon}
                                    alt="star_icon"
                                />
                            ))}
                        </div>
                        <p className="text-sm text-gray-600 font-medium">
                            ({avgRating}) • <span className="text-gray-500">{numRatings} {numRatings === 1 ? 'review' : 'reviews'}</span>
                        </p>
                    </div>
                    <p className="text-gray-600 mt-3">
                        {productData.description}
                    </p>
                    <p className="text-3xl font-medium mt-6">
                        {currency}{productData.offerPrice}
                        <span className="text-base font-normal text-gray-800/60 line-through ml-2">
                            {currency}{productData.price}
                        </span>
                    </p>
                    <hr className="bg-gray-600 my-6" />
                    <div className="overflow-x-auto">
                        <table className="table-auto border-collapse w-full max-w-72">
                            <tbody>
                                <tr>
                                    <td className="text-gray-600 font-medium">Brand</td>
                                    <td className="text-gray-800/50 ">Generic</td>
                                </tr>
                                <tr>
                                    <td className="text-gray-600 font-medium">Color</td>
                                    <td className="text-gray-800/50 ">Multi</td>
                                </tr>
                                <tr>
                                    <td className="text-gray-600 font-medium">Category</td>
                                    <td className="text-gray-800/50">
                                        {productData.category}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="flex items-center mt-10 gap-4">
                        <button onClick={() => addToCart(productData._id)} className="w-full py-3.5 bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition">
                            Add to Cart
                        </button>
                        <button onClick={() => { addToCart(productData._id); router.push('/cart') }} className="w-full py-3.5 bg-orange-500 text-white hover:bg-orange-600 transition">
                            Buy now
                        </button>
                    </div>
                </div>
            </div>

            {/* Customer Reviews & Rating Section */}
            <div className="pt-10 border-t border-gray-200">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Customer Reviews & Ratings</h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {/* Rate & Review Form */}
                    <div className="lg:col-span-5 bg-gray-50 p-6 md:p-8 rounded-2xl border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Rate this product</h3>
                        <p className="text-xs text-gray-500 mb-5">Share your feedback with other shoppers.</p>

                        <form onSubmit={handleRatingSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                                    Your Star Rating
                                </label>
                                <div className="flex items-center gap-1.5 cursor-pointer">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setSelectedRating(star)}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="p-1 focus:outline-none transition-transform hover:scale-110"
                                        >
                                            <Image
                                                src={(hoverRating || selectedRating) >= star ? assets.star_icon : assets.star_dull_icon}
                                                alt={`${star} star`}
                                                className="w-7 h-7"
                                            />
                                        </button>
                                    ))}
                                    <span className="ml-2 text-sm font-semibold text-gray-700">
                                        {hoverRating || selectedRating} / 5 Stars
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                                    Write a Review (Optional)
                                </label>
                                <textarea
                                    rows={3}
                                    value={reviewText}
                                    onChange={(e) => setReviewText(e.target.value)}
                                    placeholder="What did you like or dislike about this product?"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-orange-500 outline-none bg-white resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 rounded-xl transition text-sm shadow disabled:opacity-50"
                            >
                                {isSubmitting ? "Submitting..." : "Submit Rating"}
                            </button>
                        </form>
                    </div>

                    {/* Reviews Feed */}
                    <div className="lg:col-span-7 space-y-4">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                            Recent Customer Feedback ({productData.ratings?.length || 0})
                        </h3>

                        {productData.ratings && productData.ratings.length > 0 ? (
                            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
                                {productData.ratings.slice().reverse().map((item, idx) => (
                                    <div key={idx} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                {item.userImage ? (
                                                     <img src={item.userImage} alt={item.userName || 'Customer'} className="rounded-full w-9 h-9 object-cover" />
                                                 ) : (
                                                    <div className="w-9 h-9 rounded-full bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center">
                                                        {item.userName ? item.userName.charAt(0).toUpperCase() : 'U'}
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{item.userName || 'Anonymous Customer'}</p>
                                                    <p className="text-xs text-gray-400">
                                                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Verified Buyer'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-0.5">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Image
                                                        key={i}
                                                        className="h-3.5 w-3.5"
                                                        src={i < item.rating ? assets.star_icon : assets.star_dull_icon}
                                                        alt="star"
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        {item.review && (
                                            <p className="text-sm text-gray-600 leading-relaxed pt-1">
                                                "{item.review}"
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl p-8 text-center text-gray-500">
                                <p className="text-sm font-medium">No reviews submitted yet.</p>
                                <p className="text-xs mt-1">Be the first to rate and review this product!</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>

            <div className="flex flex-col items-center">
                <div className="flex flex-col items-center mb-4 mt-16">
                    <p className="text-3xl font-medium">Featured <span className="font-medium text-orange-600">Products</span></p>
                    <div className="w-28 h-0.5 bg-orange-600 mt-2"></div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6 pb-14 w-full">
                    {products && products.slice(0, 5).map((product, index) => <ProductCard key={index} product={product} />)}
                </div>
                <button className="px-8 py-2 mb-16 border rounded text-gray-500/70 hover:bg-slate-50/90 transition">
                    See more
                </button>
            </div>
        </div>
        <Footer />
    </>
    ) : <Loading />
};

export default Product;