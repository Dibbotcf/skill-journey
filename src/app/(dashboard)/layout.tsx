import { redirect } from 'next/navigation'
import Link from 'next/link'
import { auth } from '@/lib/auth'
import { LayoutDashboard, LogOut, BookOpen, User, Home, Zap } from 'lucide-react'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/auth/login')
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border bg-surface fixed top-0 bottom-0 left-0 z-30">
        <div className="p-6 border-b border-border">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-accent-gradient flex items-center justify-center shadow-glow-sm">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Skill Journey</span>
          </Link>
        </div>

        <div className="p-4 flex-grow space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-primary bg-white/5 font-medium border border-border">
            <LayoutDashboard className="w-5 h-5 text-accent" />
            My Dashboard
          </Link>
          <Link href="/courses" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <BookOpen className="w-5 h-5" />
            Browse Courses
          </Link>
          <Link href="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors">
            <User className="w-5 h-5" />
            Profile Settings
          </Link>
          {session.user.role === 'admin' && (
            <Link href="/admin" target="_blank" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors mt-4">
              <LogOut className="w-5 h-5 text-warning" />
              Admin Panel
            </Link>
          )}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-xl bg-accent-gradient flex items-center justify-center font-bold text-white shadow-glow-sm">
              {session.user.name?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-text-primary truncate">{session.user.name}</p>
              <p className="text-xs text-text-muted truncate">{session.user.email}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden h-16 border-b border-border bg-surface flex items-center justify-between px-4 sticky top-0 z-30">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-accent-gradient flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
          </Link>
          <Link href="/dashboard" className="text-text-primary font-medium">Dashboard</Link>
          <Link href="/profile" className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
            {session.user.name?.[0]}
          </Link>
        </header>

        <div className="flex-1 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  )
}
