import { auth, signOut } from "@/auth"
import { redirect } from "next/navigation"
import { 
  LogOut, 
  ShieldCheck, 
  Terminal, 
  Activity, 
  Layers, 
  User, 
  Clock, 
  CheckCircle,
  Database,
  Cpu
} from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  // Get user initials for avatar fallback
  const getInitials = (name?: string | null) => {
    if (!name) return "U"
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase()
  }

  // Get current date/time formatted
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans pb-12">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[50%] h-[50%] rounded-full bg-violet-600/5 blur-[150px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#09090b]/80 border-b border-neutral-900 px-6 lg:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/10">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold tracking-tight text-lg bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-300">
              AuthCore
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* User Profile Badge */}
            <div className="hidden sm:flex items-center gap-3 bg-neutral-900/50 border border-neutral-800 rounded-full pl-3 pr-4 py-1.5 hover:border-neutral-700 transition-colors">
              {session.user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={session.user.image} 
                  alt={session.user.name || "User Avatar"} 
                  className="w-6 h-6 rounded-full object-cover border border-neutral-700" 
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-violet-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {getInitials(session.user.name)}
                </div>
              )}
              <span className="text-xs font-medium text-neutral-300">{session.user.email}</span>
            </div>

            {/* Logout button using Next.js Server Actions */}
            <form
              action={async () => {
                "use server"
                await signOut({ redirectTo: "/login" })
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log Out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 relative z-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-1.5">
            Security Dashboard
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">
            Welcome back, {session.user.name || "Administrator"}
          </h2>
          <p className="text-sm text-neutral-400">
            Current system status for {formattedDate}
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1: User Session Info */}
          <div className="bg-neutral-900/40 border border-neutral-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-neutral-700 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition-colors pointer-events-none" />
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-violet-500/10 text-violet-400">
                <User className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Active Profile</h3>
            </div>
            
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">Display Name</p>
                <p className="text-neutral-200 font-medium">{session.user.name || "N/A"}</p>
              </div>
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">Email Address</p>
                <p className="text-neutral-200 font-medium break-all">{session.user.email}</p>
              </div>
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">User Identifier</p>
                <code className="text-violet-300 font-mono text-xs bg-violet-950/20 px-2 py-0.5 rounded border border-violet-900/30 break-all inline-block">
                  {session.user.id || "N/A"}
                </code>
              </div>
            </div>
          </div>

          {/* Card 2: Security & Configuration */}
          <div className="bg-neutral-900/40 border border-neutral-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-neutral-700 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors pointer-events-none" />
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Session Parameters</h3>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">Session Strategy</p>
                <span className="inline-flex items-center gap-1.5 bg-neutral-800 text-neutral-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-neutral-700">
                  <CheckCircle className="h-3 w-3 text-emerald-400" /> JWT (Secure Cookie)
                </span>
              </div>
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">Auth Secret Status</p>
                <span className="inline-flex items-center gap-1.5 bg-neutral-800 text-neutral-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-neutral-700">
                  <CheckCircle className="h-3 w-3 text-emerald-400" /> Active & Encrypted
                </span>
              </div>
              <div>
                <p className="text-neutral-500 text-xs uppercase tracking-wider mb-1">Provider Type</p>
                <span className="inline-flex items-center gap-1.5 bg-violet-950/40 text-violet-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-violet-900/40">
                  Credentials Provider
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: System Analytics */}
          <div className="bg-neutral-900/40 border border-neutral-800 rounded-3xl p-6 backdrop-blur-sm relative overflow-hidden group hover:border-neutral-700 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Server Telemetry</h3>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2">
                <span className="text-neutral-400 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-neutral-500" /> CPU Allocation
                </span>
                <span className="font-mono text-xs text-neutral-300">0.02% load</span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2">
                <span className="text-neutral-400 flex items-center gap-2">
                  <Database className="h-4 w-4 text-neutral-500" /> Database Link
                </span>
                <span className="font-mono text-xs text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Mock Connected
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-400 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-neutral-500" /> Edge Middleware
                </span>
                <span className="font-mono text-xs text-violet-400">Active v15.5</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Log Console */}
        <div className="bg-[#141417]/70 border border-neutral-800 rounded-3xl p-6 backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <Terminal className="h-5 w-5 text-neutral-500" />
              <h3 className="font-semibold text-white text-base">Session Metadata Decrypted Log</h3>
            </div>
            <span className="text-neutral-500 text-xs font-mono">Live Sync</span>
          </div>

          <div className="bg-[#09090b]/80 border border-neutral-800/60 rounded-2xl p-4 font-mono text-xs text-neutral-400 space-y-2 overflow-x-auto">
            <p className="text-neutral-600">[2026-07-03T10:15:31] INFO: Initializing NextAuth handlers...</p>
            <p className="text-neutral-600">[2026-07-03T10:16:09] INFO: Edge route matching complete.</p>
            <p className="text-emerald-500/90">[2026-07-03T10:17:16] SUCCESS: Authenticated session verified for user &quot;{session.user.email}&quot;.</p>
            <p className="text-violet-400">[2026-07-03T10:17:16] DECRYPT: JWT token payload verified with secret algorithm.</p>
            <p className="text-neutral-400/90">&gt; session_cookie: {`session_token_id_${session.user.id?.substring(0, 8)}...`}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
