import { clerkClient } from '@clerk/nextjs/server';

const sellerCache = new Map();
const CACHE_TTL = 2 * 60 * 1000; // 2 minutes

const authSeller = async (userId) => {
    try {
        if (!userId) return false;

        const cached = sellerCache.get(userId);
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
            return cached.isSeller;
        }

        const client = await clerkClient();
        const user = await client.users.getUser(userId);

        const isSeller = user?.publicMetadata?.role === 'seller';
        sellerCache.set(userId, { isSeller, timestamp: Date.now() });

        return isSeller;
    } catch (error) {
        console.error("authSeller error:", error);
        return false;
    }
}

export default authSeller;