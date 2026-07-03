import fs from "fs"
import path from "path"

const DB_PATH = path.join(process.cwd(), "src/data/users.json")

export interface User {
  id: string
  name: string
  email: string
  password?: string
}

export function getUsers(): User[] {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return []
    }
    const fileContent = fs.readFileSync(DB_PATH, "utf-8")
    return JSON.parse(fileContent)
  } catch (error) {
    console.error("Error reading users database:", error)
    return []
  }
}

export function findUserByEmail(email: string): User | undefined {
  const users = getUsers()
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export function createUser(user: Omit<User, "id">): User {
  const users = getUsers()
  const newUser: User = {
    ...user,
    id: `user-${Date.now()}`,
  }
  users.push(newUser)
  
  // Ensure directory exists
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  
  fs.writeFileSync(DB_PATH, JSON.stringify(users, null, 2), "utf-8")
  return newUser
}
