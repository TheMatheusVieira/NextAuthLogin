"use server"

import { findUserByEmail, createUser } from "@/lib/db"

export async function registerUser(prevState: unknown, formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Basic validations
  if (!name || !email || !password) {
    return { success: false, error: "Please fill out all fields." }
  }

  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters long." }
  }

  try {
    // Check if user already exists
    const existingUser = findUserByEmail(email)
    if (existingUser) {
      return { success: false, error: "An account with this email already exists." }
    }

    // Save user to local database
    createUser({
      name,
      email,
      password,
    })

    return { success: true }
  } catch (error) {
    console.error("Registration error:", error)
    return { success: false, error: "Failed to create user. Please try again." }
  }
}
