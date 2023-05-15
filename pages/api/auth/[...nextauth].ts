import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import FacebookProvider from 'next-auth/providers/facebook'
// import EmailProvider from 'next-auth/providers/email'

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN

// For more information on each option (and a full list of options) go to
// https://next-auth.js.org/configuration/options
export const authOptions: NextAuthOptions = {
  // https://next-auth.js.org/configuration/providers/oauth
  providers: [
    /* EmailProvider({
         server: process.env.EMAIL_SERVER,
         from: process.env.EMAIL_FROM,
       }),
    */
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      type: 'credentials',
      credentials: {
        email: { label: 'Email Address', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials, req) {
        const res = await fetch(BASE_URL + '/customer/login', {
          method: 'POST',
          body: JSON.stringify(credentials),
          headers: { 'Content-Type': 'application/json' }
        })

        const { data, errors } = await res.json()

        if (errors) throw errors

        if (res.ok && data) {
          return data
        }

        return null
      },
    }),
    CredentialsProvider({
      id: 'signup',
      name: 'Signup',
      type: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials, req) {
        // Add logic here to look up the user from the credentials supplied
        const user = { id: '1', name: 'J Smith', email: 'jsmith@example.com' }
        // const user = {
        //   name: 'test',
        //   access_token: 'test', // <-- retrive JWT token from Drupal response
        // }
        if (user) {
          // Any object returned will be saved in `user` property of the JWT
          return user
        } else {
          // If you return null then an error will be displayed advising the user to check their details.
          return null

          // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET,
    }),
  ],
  callbacks: {
    async jwt({ token, user, account, profile, isNewUser }) {
      console.log(user, account);

      // if (['google', 'facebook'].includes(account.provider)) {
      //   const res = await fetch('/loginendpoint', {
      //     method: 'POST',
      //     body: JSON.stringify({ userId: account.userId }),
      //     headers: { 'Content-Type': 'application/json' }
      //   })
      //   const { token: serverJWT } = await res.json()
      //   token.serverJWT = serverJWT
      // }

      if (user) {
        token.accessToken = user.token
      }

      return token
    },
    async session({ session, token }) {
      return { ...session, token }
    },
    // async redirect({ url, baseUrl }) {
    //   if (url === '/user') {
    //     return Promise.resolve('/')
    //   }
    //   return Promise.resolve('/')
    // }
  },
  pages: {
    signIn: '/signin',
    signOut: '/signout',
    // error: '/auth/error', // Error code passed in query string as ?error=
    // verifyRequest: '/auth/verify-request', // (used for check email message)
    // newUser: '/?new-user=true' // New users will be directed here on first sign in (leave the property out if not of interest)
  }
}

export default NextAuth(authOptions)