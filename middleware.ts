import { withAuth } from 'next-auth/middleware'

// More on how NextAuth.js middleware works: https://next-auth.js.org/configuration/nextjs#middleware
export default withAuth(
  // `withAuth` augments your `Request` with the user's token.
  function middleware(req) {
    // console.log(req.nextauth.token)
  }, {
  callbacks: {
    authorized({ req, token }) {
      // `/admin` requires admin role
      if (req.nextUrl.pathname.startsWith('/admin/login')) return !token

      if (req.nextUrl.pathname.startsWith('/admin')) {
        return token?.role === 'admin'
      }

      // `/business/hotel` requires admin-hotel role
      if (req.nextUrl.pathname.startsWith('/business/hotel/login')) return !token
      if (req.nextUrl.pathname.startsWith('/business/hotel/signup')) return !token
      if (req.nextUrl.pathname.startsWith('/business/hotel/forgot-password')) return !token

      if (req.nextUrl.pathname.startsWith('/business/hotel')) {
        return token?.role === 'admin-hotel'
      }

      return !!token
    },
  },
})

export const config = { matcher: ['/admin', '/admin/(.*)', '/business/hotel', '/business/hotel/(.*)', '/user', '/user/(.*)'] }