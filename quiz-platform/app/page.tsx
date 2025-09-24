"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { HomePage } from "@/components/home/home-page"

interface User {
  name: string
  phone: string
}

export default function Page() {
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (userData: User) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />
  }

  return <HomePage user={user} onLogout={handleLogout} />
}
