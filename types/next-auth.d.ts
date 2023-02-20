import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  /**
   * The shape of the returned object in the OAuth providers' profile callback, available in the jwt and session callbacks, or the second parameter of the session callback, when using a database.
   */
  interface User {
    access_token?: string
  }

  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    user: {
      /** The user's access token */
      access_token?: string
    } & DefaultSession["user"]
  }



  interface JWT {
    /** The user's role */
    userRole?: 'user' | 'admin'
  }
}