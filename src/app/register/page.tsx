"use client"

import { useActionState, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { registerUser } from "@/app/actions/register"
import { Mail, Lock, ArrowRight, User, AlertCircle, Sparkles, Check, ChevronLeft } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [state, formAction, isPending] = useActionState(registerUser, null)
  const [registerSuccess, setRegisterSuccess] = useState(false)

  useEffect(() => {
    if (state?.success) {
      setRegisterSuccess(true)
      const timer = setTimeout(() => {
        router.push("/login")
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [state, router])

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#09090b] text-[#fafafa] overflow-hidden font-sans">
      {/* Decorative Gradient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      
      {/* Decorative Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(#fafafa 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative z-10 w-full max-w-md px-6 py-12">
        {/* Logo / Header */}
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
            Create an account
          </h1>
          <p className="text-sm text-neutral-400 mt-2">
            Sign up to get access to your secure environment
          </p>
        </div>

        {/* Register Card */}
        <div className="bg-[#18181b]/60 backdrop-blur-xl border border-neutral-800 rounded-3xl p-8 shadow-2xl shadow-black/40">
          <form action={formAction} className="space-y-5">
            {/* Error Message */}
            {state?.error && (
              <div className="flex items-start gap-3 bg-red-950/40 border border-red-900/60 text-red-200 px-4 py-3 rounded-2xl text-sm transition-all duration-300 animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
                <span>{state.error}</span>
              </div>
            )}

            {/* Success Message */}
            {registerSuccess && (
              <div className="flex items-start gap-3 bg-emerald-950/40 border border-emerald-900/60 text-emerald-200 px-4 py-3 rounded-2xl text-sm transition-all duration-300 animate-in fade-in slide-in-from-top-2">
                <Check className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>Registration successful! Redirecting to login...</span>
              </div>
            )}

            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-violet-400 transition-colors">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-[#09090b]/80 border border-neutral-800 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all group-hover:border-neutral-700"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-violet-400 transition-colors">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-[#09090b]/80 border border-neutral-800 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all group-hover:border-neutral-700"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-xs font-semibold text-neutral-300 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-neutral-500 group-focus-within:text-violet-400 transition-colors">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  placeholder="Min. 6 characters"
                  className="w-full bg-[#09090b]/80 border border-neutral-800 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all group-hover:border-neutral-700"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending || registerSuccess}
              className={`w-full relative overflow-hidden bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium rounded-2xl py-3.5 px-4 text-sm shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all duration-300 flex items-center justify-center gap-2 group active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${registerSuccess ? 'from-emerald-600 to-teal-600' : ''}`}
            >
              {registerSuccess ? (
                <>
                  <Check className="h-4 w-4 animate-bounce" />
                  <span>Success! Directing...</span>
                </>
              ) : isPending ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Login Redirection Link */}
          <div className="mt-6 text-center text-xs text-neutral-500">
            Already have an account?{" "}
            <a href="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors">
              Sign In
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
