import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import FacebookProvider from 'next-auth/providers/facebook'
// import EmailProvider from 'next-auth/providers/email'

const BASE_URL = process.env.NEXT_PUBLIC_API_DOMAIN
const ROLES = {
  customer: 'customer',
  agent: 'agent',
  admin: 'admin',
  'admin-hotel': 'hotel-business',
  'admin-car': 'car-business'
}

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
        role: { label: 'User Type', type: 'text' },
        type: { label: 'Login Type', type: 'text' },
        phone: { label: 'Phone Number', type: 'text' },
        code: { label: 'Verification Code', type: 'text' },
        email: { label: 'Email Address', type: 'email' },
        password: { label: 'Password', type: 'password' },
        useragent_info: { label: 'User Agent', type: 'text' },
        device_info: { label: 'Device Info', type: 'text' },
        location_info: { label: 'Location Info', type: 'text' },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(`${BASE_URL}/${ROLES?.[credentials.role] || 'customer'}/${credentials.type === 'phone' ? 'phone-login-verify' : 'login'}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials.type === 'phone' ? {
              phone: credentials.phone,
              code: credentials.code
            } : {
              email: credentials.email,
              password: credentials.password,
              useragent_info: credentials?.useragent_info || '',
              device_info: credentials?.device_info || '',
              location_info: credentials?.location_info || '',
            }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return { ...data, role: credentials.role }
          }

          throw 'User not found'
        } catch (error) {
          throw new Error(error)
        }
      },
    }),
    GoogleProvider({
      id: 'googleForCustomer',
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    GoogleProvider({
      id: 'googleForAgent',
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    FacebookProvider({
      id: 'facebookForCustomer',
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET,
    }),
    FacebookProvider({
      id: 'facebookForAgent',
      clientId: process.env.FACEBOOK_ID,
      clientSecret: process.env.FACEBOOK_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (['googleForCustomer', 'googleForAgent', 'facebookForCustomer', 'facebookForAgent'].includes(account?.provider)) {
        try {
          const res = await fetch(`${BASE_URL}/${['googleForCustomer', 'facebookForCustomer'].includes(account?.provider) ? 'customer' : 'agent'}/social-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email, [`${['googleForCustomer', 'googleForAgent'].includes(account.provider) ? 'gsocial_ids' : 'fsocial_ids'}`]: user.id }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            return true
          }

          throw 'Unknown error'
        } catch (error) {
          return false
        }
      }

      return true
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      if (user) {
        token.id = user.id
        token.accessToken = user.token
        token.role = user.role
        token.username = user.username
      }

      if (['googleForCustomer', 'googleForAgent', 'facebookForCustomer', 'facebookForAgent'].includes(account?.provider)) {
        try {
          const res = await fetch(`${BASE_URL}/${['googleForCustomer', 'facebookForCustomer'].includes(account?.provider) ? 'customer' : 'agent'}/social-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: user.email, [`${['googleForCustomer', 'googleForAgent'].includes(account.provider) ? 'gsocial_ids' : 'fsocial_ids'}`]: user.id }),
          })

          const { data, errors } = await res.json()

          if (errors) throw errors

          if (res.ok && data) {
            token.id = data?.id_customer;
            token.accessToken = data?.token
            token.role = ['googleForCustomer', 'facebookForCustomer'].includes(account?.provider) ? 'customer' : 'agent'
            token.username = data?.username
          }
        } catch (error) {
          console.error(error)
        }
      }

      return token
    },
    async session({ session, token }) {
      return { user: { ...session.user, accessToken: token.accessToken, id: token.id, role: token.role, username: token.username }, expires: session.expires }
    },
    async redirect({ url, baseUrl }) {
      if (url === '/') {
        return Promise.resolve('/?refresh=true');
      }
      return Promise.resolve(url);
    }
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