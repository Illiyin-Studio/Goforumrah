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
<<<<<<< HEAD
=======
        role: { label: 'User Type', type: 'text' },
        type: { label: 'Login Type', type: 'text' },
        phone: { label: 'Phone Number', type: 'text' },
        code: { label: 'Verification Code', type: 'text' },
>>>>>>> 833cdfa2d968e8f7017e22014f1cb251d101386a
        email: { label: 'Email Address', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials, req) {
        try {
<<<<<<< HEAD
          const res = await fetch(BASE_URL + '/customer/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
=======
          const res = await fetch(`${BASE_URL}/${credentials.role === 'agent' ? 'agent' : 'customer'}/${credentials.type === 'phone' ? 'phone-login-verify' : 'login'}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials.type === 'phone' ? {
              phone: credentials.phone,
              code: credentials.code
            } : {
              email: credentials.email,
              password: credentials.password
            }),
>>>>>>> 833cdfa2d968e8f7017e22014f1cb251d101386a
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return data
          }

          throw 'User not found'
        } catch (error) {
          throw new Error(error)
        }
      },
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
    async signIn({ user, account, profile, email, credentials }) {
      // TODO: Login to API when social login success (temporarely disabled)
      // if (account?.provider === 'google' || account?.provider === 'facebook') {
      //   try {
      //     const res = await fetch(BASE_URL + '/customer/social-login', {
      //       method: 'POST',
      //       headers: { 'Content-Type': 'application/json' },
      //       body: JSON.stringify({ email: user.email, social_ids: user.id }),
      //     })

      //     const { data, errors } = await res.json()

      //     if (errors) throw errors

      //     if (res.ok && data) {
      //       return true
      //     }

      //     throw 'Unknown error'
      //   } catch (error) {
      //     return false
      //   }
      // }

      return true
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      // TODO: Retrieve access token when social login success
      // if (account?.provider === 'google' || account?.provider === 'facebook') {
      //   try {
      //     const res = await fetch(BASE_URL + '/customer/social-login', {
      //       method: 'POST',
      //       headers: { 'Content-Type': 'application/json' },
      //       body: JSON.stringify({ email: user.email, social_ids: user.id }),
      //     })

      //     const { data, errors } = await res.json()

      //     if (errors) throw errors

      //     if (res.ok && data) {
      //      token.accessToken=data?.token
      //     }

      //     throw 'Unknown error'
      //   } catch (error) {
      //     console.error(error)

      //   }
      // }

      if (user) {
        token.accessToken = user.token
      }

      return token
    },
    async session({ session, token }) {
      // console.log({ token, session });
      return { user: { ...session.user, accessToken: token.accessToken }, expires: session.expires }
    },
    // async redirect({ url, baseUrl }) {
    //   if (url === '/user') {
    //     return Promise.resolve('/')
    //   }
    //   return Promise.resolve('/')
    // }
  },
  pages: {
    signIn: '/', // /signin
    signOut: '/', // /signout
    error: '/', // /auth/error Error code passed in query string as ?error=
    verifyRequest: '/', // /auth/verify-request (used for check email message)
    // newUser: '/?new-user=true' // New users will be directed here on first sign in (leave the property out if not of interest)
  },
  session: {
    maxAge: 60 * 60 * 24
  },
  debug: process.env.NODE_ENV !== 'production',
  secret: process.env.NEXTAUTH_SECRET
}

export default NextAuth(authOptions)