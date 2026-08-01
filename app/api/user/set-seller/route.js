import { auth, clerkClient } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ success: false, message: 'Not logged in' })
        }

        const client = await clerkClient()
        await client.users.updateUserMetadata(userId, {
            publicMetadata: {
                role: 'seller'
            }
        })

        return NextResponse.json({ success: true, message: `User ${userId} has been granted seller role. Please refresh the page.` })
    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}
