import { withAuth } from "next-auth/middleware"

export default withAuth(
    function middleware(req) {
        // Custom logic to check roles if needed
        // req.nextauth.token?.role
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
)

export const config = { matcher: ["/dashboard/:path*", "/inventory/:path*"] }
