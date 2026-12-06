import { prisma } from "@/lib/db"
import { auth } from "@clerk/nextjs/server"

export async function  requireUser() {
    const { userId }= await auth.protect()

    const user = await prisma.user.findUnique({
        where: {clerkId: userId},
    })

    if(!user){
        throw new Error("user not found. completed onboarding first.")
    }
    return user
}