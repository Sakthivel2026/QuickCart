'use client'
import { useRouter } from "next/navigation";
import { useUser, useAuth } from "@clerk/nextjs";
import { createContext, useContext, useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const useAppContext = () => {
    return useContext(AppContext)
}

export const AppContextProvider = (props) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY
    const router = useRouter()

    const { user, isLoaded } = useUser()
    const { getToken } = useAuth()

    const [products, setProducts] = useState([])
    const [isLoadingProducts, setIsLoadingProducts] = useState(true)
    const [userData, setUserData] = useState(false)
    const [isSeller, setIsSeller] = useState(false)
    const [cartItems, setCartItems] = useState({})

    const fetchProductData = useCallback(async () => {
        try {
            setIsLoadingProducts(true)
            const { data } = await axios.get('/api/product/list')
            if (data.success) {
                setProducts(data.products)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        } finally {
            setIsLoadingProducts(false)
        }
    }, [])

    const fetchUserData = useCallback(async () => {
        try {
            setIsSeller(user?.publicMetadata?.role === 'seller')
            const token = await getToken();
            if (!token || !user) return;
            const config = { headers: { Authorization: `Bearer ${token}`, 'x-user-id': user.id } };
            const { data } = await axios.get('/api/user/data', config);

            if (data.success) {
                setUserData(data.user)
                setCartItems(data.user.cartItems || {})
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }, [user, getToken])

    const addToCart = async (itemId) => {
        let cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            cartData[itemId] += 1;
        } else {
            cartData[itemId] = 1;
        }
        setCartItems(cartData);

        if (user) {
            try {
                const token = await getToken();
                if (!token || !user) return;
                const config = { headers: { Authorization: `Bearer ${token}`, 'x-user-id': user.id } };
                await axios.post('/api/cart/update', { cartData }, config);
                toast.success('Item added to cart')
            } catch (error) {
                toast.error(error.message)
            }
        }
    }

    const updateCartQuantity = async (itemId, quantity) => {
        let cartData = structuredClone(cartItems);
        if (quantity === 0) {
            delete cartData[itemId];
        } else {
            cartData[itemId] = quantity;
        }
        setCartItems(cartData)
        if (user) {
            try {
                const token = await getToken();
                if (!token || !user) return;
                const config = { headers: { Authorization: `Bearer ${token}`, 'x-user-id': user.id } };
                await axios.post('/api/cart/update', { cartData }, config);
                toast.success('Cart updated')
            } catch (error) {
                toast.error(error.message)
            }
        }
    }

    const getCartCount = useCallback(() => {
        let totalCount = 0;
        for (const items in cartItems) {
            if (cartItems[items] > 0) {
                totalCount += cartItems[items];
            }
        }
        return totalCount;
    }, [cartItems]);

    const getCartAmount = useCallback(() => {
        let totalAmount = 0;
        for (const items in cartItems) {
            let itemInfo = products.find((product) => product._id === items);
            if (!itemInfo) continue;
            if (cartItems[items] > 0) {
                totalAmount += itemInfo.offerPrice * cartItems[items];
            }
        }
        return Math.floor(totalAmount * 100) / 100;
    }, [cartItems, products]);

    // Fetch products on mount
    useEffect(() => {
        fetchProductData()
    }, [])

    // When user state resolves, fetch user data and update seller status
    useEffect(() => {
        if (user) {
            fetchUserData()
            setIsSeller(user.publicMetadata?.role === 'seller')
        } else {
            setIsSeller(false)
        }
    }, [user])

    const value = useMemo(() => ({
        user, isLoaded, getToken,
        currency, router,
        isSeller, setIsSeller,
        userData, fetchUserData,
        products, fetchProductData,
        isLoadingProducts,
        cartItems, setCartItems,
        addToCart, updateCartQuantity,
        getCartCount, getCartAmount
    }), [user, isLoaded, getToken, currency, router, isSeller, userData, products, isLoadingProducts, cartItems, getCartCount, getCartAmount, fetchProductData, fetchUserData]);

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}