import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { authConfig } from "./auth.config"
import { findUserByEmail } from "@/lib/db"

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET || "4ccfa384a6c4fa1566be3369a45612ba8087707e4d8fb85c5b525f0e1ec074d0",
  providers: [
    ...authConfig.providers,
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "user@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }
        
        const email = credentials.email as string
        const password = credentials.password as string

        // Find user in the local file database
        const user = findUserByEmail(email)
        
        if (user && user.password === password) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(user.email)}`
          }
        }
        
        return null
      }
    })
  ]
})
