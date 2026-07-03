import { auth } from "@/auth"
import { ShieldCheck, ArrowRight, Key, Zap, Lock, Globe } from "lucide-react"

export default async function Home() {
  const session = await auth()
  const isLoggedIn = !!session?.user

  return (
    <div className="relative min-h-screen flex flex-col bg-[#09090b] text-[#fafafa] overflow-hidden font-sans">
      {/* Decorative gradient backgrounds */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none" />

      {/* Decorative grid lines */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none" 
        style={{
          backgroundImage: `linear-gradient(#fafafa 1px, transparent 1px), linear-gradient(to right, #fafafa 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Header / Navbar */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-300">
            AuthCore
          </span>
        </div>

        <div>
          {isLoggedIn ? (
            <a 
              href="/dashboard" 
              className="bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 text-neutral-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              Dashboard <ArrowRight className="h-3 w-3" />
            </a>
          ) : (
            <a 
              href="/login" 
              className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg shadow-violet-500/10 hover:shadow-violet-500/20 transition-all cursor-pointer"
            >
              Sign In
            </a>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-center items-center py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-950/30 border border-violet-900/40 text-violet-300 text-xs px-3.5 py-1.5 rounded-full mb-6">
          <Zap className="h-3.5 w-3.5 text-violet-400" />
          <span>Next.js 15 & React 19 Compatible</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-100 to-neutral-500 max-w-3xl leading-[1.1] mb-6">
          The Premium Authentication Foundation for Your Next Project
        </h1>

        <p className="text-sm sm:text-lg text-neutral-400 max-w-xl mb-10 leading-relaxed">
          Secure route protection, flexible credentials provider, edge-compatible middleware, and seamless session management built with NextAuth.js v5.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-20 w-full sm:w-auto">
          {isLoggedIn ? (
            <a
              href="/dashboard"
              className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm py-3.5 px-6 shadow-lg shadow-violet-500/15 flex items-center justify-center gap-2 group transition-all"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          ) : (
            <>
              <a
                href="/login"
                className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm py-3.5 px-6 shadow-lg shadow-violet-500/15 flex items-center justify-center gap-2 group transition-all"
              >
                Launch Secure Login
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://authjs.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto rounded-2xl border border-neutral-800 hover:border-neutral-700 bg-neutral-900/50 hover:bg-neutral-900 text-neutral-300 hover:text-white font-medium text-sm py-3.5 px-6 transition-all flex items-center justify-center gap-2"
              >
                Auth.js Docs
              </a>
            </>
          )}
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl w-full text-left">
          <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-6 hover:border-neutral-700 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-violet-600/10 flex items-center justify-center mb-4 text-violet-400">
              <Lock className="h-5 w-5" />
            </div>
            <h3 className="text-white font-semibold mb-2">Secure Routing</h3>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Edge-compatible middleware dynamically intercepting requests and managing redirects based on authenticated session state.
            </p>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-6 hover:border-neutral-700 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-indigo-600/10 flex items-center justify-center mb-4 text-indigo-400">
              <Key className="h-5 w-5" />
            </div>
            <h3 className="text-white font-semibold mb-2">JWT Cryptography</h3>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Session state is preserved in signed, encrypted JSON Web Tokens stored securely in HTTP-only client-side cookies.
            </p>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-800/80 rounded-2xl p-6 hover:border-neutral-700 transition-colors">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/10 flex items-center justify-center mb-4 text-emerald-400">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="text-white font-semibold mb-2">React 19 & Next 15</h3>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Optimized for React Server Actions and the Next.js App Router, enabling seamless client and server integration.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 py-8 mt-12 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-neutral-500 text-xs">
        <p>© 2026 AuthCore Systems. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-neutral-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-neutral-300 transition-colors">Terms of Service</a>
        </div>
      </footer>
    </div>
  )
}
