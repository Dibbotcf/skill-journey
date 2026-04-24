'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Search, LogIn, LayoutDashboard, User, LogOut, ChevronDown, BookOpen } from 'lucide-react'
import { useSession, signOut } from 'next-auth/react'
import Button from '@/components/ui/Button'

const categories = [
  { href: '/courses?category=ui-ux', label: 'UI/UX Design' },
  { href: '/courses?category=fullstack-web', label: 'Web Development' },
  { href: '/courses?category=marketing', label: 'Marketing' },
  { href: '/courses?category=ai', label: 'Artificial Intelligence' },
]

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [catDropdown, setCatDropdown] = useState(false)
  const [userDropdown, setUserDropdown] = useState(false)
  const pathname = usePathname()
  const { data: session } = useSession()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setCatDropdown(false)
    setUserDropdown(false)
  }, [pathname])

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-40
        transition-all duration-300
        ${scrolled ? 'bg-surface shadow-soft border-b border-border' : 'bg-surface/80 backdrop-blur-md'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Left: Logo & Categories */}
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-text-primary">SkillJourney</span>
            </Link>

            <div className="hidden md:block relative" onMouseLeave={() => setCatDropdown(false)}>
              <button 
                onMouseEnter={() => setCatDropdown(true)}
                className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary font-medium transition-colors py-2"
              >
                Browse <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {catDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-56 bg-surface rounded-2xl shadow-card border border-border overflow-hidden pt-2 pb-2"
                  >
                    {categories.map((c) => (
                      <Link key={c.href} href={c.href} className="block px-5 py-3 text-sm text-text-secondary hover:bg-surface-elevated hover:text-accent transition-colors">
                        {c.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center: Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-2xl px-6">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-muted group-focus-within:text-accent transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-3 bg-surface-elevated border border-transparent rounded-full text-sm placeholder-text-muted focus:bg-surface focus:border-accent focus:ring-4 focus:ring-accent-light transition-all outline-none"
                placeholder="What do you want to learn today?"
              />
            </div>
          </div>

          {/* Right: Auth / User */}
          <div className="hidden md:flex items-center gap-4">
            {session?.user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-border hover:bg-surface-elevated transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-bold text-white">
                    {session.user.name?.[0]?.toUpperCase()}
                  </div>
                  <ChevronDown className="w-4 h-4 text-text-muted" />
                </button>

                <AnimatePresence>
                  {userDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-56 bg-surface rounded-2xl overflow-hidden shadow-card border border-border"
                    >
                      <div className="px-4 py-3 border-b border-border bg-surface-elevated/50">
                        <p className="text-sm font-medium text-text-primary truncate">{session.user.name}</p>
                        <p className="text-xs text-text-muted truncate">{session.user.email}</p>
                      </div>
                      <div className="p-2">
                        <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors" onClick={() => setUserDropdown(false)}>
                          <LayoutDashboard className="w-4 h-4" /> My Dashboard
                        </Link>
                        <Link href="/profile" className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors" onClick={() => setUserDropdown(false)}>
                          <User className="w-4 h-4" /> Profile Settings
                        </Link>
                      </div>
                      <div className="border-t border-border p-2">
                        <button onClick={() => { signOut(); setUserDropdown(false) }} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-danger hover:bg-danger-light transition-colors">
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors px-2">
                  Sign In
                </Link>
                <Link href="/auth/register">
                  <Button size="md">Start Learning</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-t border-border overflow-hidden shadow-card"
          >
            <div className="px-4 py-6 space-y-6">
              <div className="relative w-full group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-text-muted" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-11 pr-4 py-3 bg-surface-elevated border border-transparent rounded-xl text-sm placeholder-text-muted outline-none"
                  placeholder="Search courses..."
                />
              </div>

              <div className="space-y-1">
                <p className="px-2 text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Categories</p>
                {categories.map((c) => (
                  <Link key={c.href} href={c.href} className="block px-3 py-2.5 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors">
                    {c.label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-3">
                {session?.user ? (
                  <>
                    <Link href="/dashboard">
                      <Button variant="secondary" size="lg" fullWidth leftIcon={<LayoutDashboard className="w-4 h-4" />}>
                        Dashboard
                      </Button>
                    </Link>
                    <Button variant="ghost" size="lg" fullWidth onClick={() => signOut()} className="text-danger">
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/register">
                      <Button size="lg" fullWidth>Start Learning for Free</Button>
                    </Link>
                    <Link href="/auth/login">
                      <Button variant="ghost" size="lg" fullWidth>Sign In</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
