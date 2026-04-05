import Nextauth from "next-auth"
import authOptions from "@/lib/auth"

const handler = Nextauth(authOptions)

export {handler as GET, handler as POST}

