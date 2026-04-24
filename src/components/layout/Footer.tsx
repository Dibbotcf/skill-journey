'use client'

import Link from 'next/link'
import { Zap, Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface mt-20 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 rounded-xl bg-accent-gradient flex items-center justify-center shadow-glow-sm">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Skill Journey</span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Empowering the next generation of tech professionals in Bangladesh with premium, project-based learning.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <SocialLink href="#" icon={<Twitter className="w-4 h-4" />} />
              <SocialLink href="#" icon={<Github className="w-4 h-4" />} />
              <SocialLink href="#" icon={<Linkedin className="w-4 h-4" />} />
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Courses</h3>
            <ul className="space-y-3">
              <FooterLink href="/courses?category=fullstack-web">Full-Stack Web Dev</FooterLink>
              <FooterLink href="/courses?category=saas">SaaS Development</FooterLink>
              <FooterLink href="/courses?category=ui-ux">UI/UX Design</FooterLink>
              <FooterLink href="/courses?category=seo-marketing">SEO & Marketing</FooterLink>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-text-primary mb-4">Platform</h3>
            <ul className="space-y-3">
              <FooterLink href="/about">About Us</FooterLink>
              <FooterLink href="/pricing">Pricing & Bundles</FooterLink>
              <FooterLink href="/instructors">Our Instructors</FooterLink>
              <FooterLink href="/contact">Contact Support</FooterLink>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Stay Updated</h3>
            <p className="text-text-muted text-sm mb-4">
              Get notified about new courses, discounts, and tech news.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-surface-elevated border border-border rounded-xl px-4 py-2 text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-xl bg-accent-gradient flex items-center justify-center shrink-0 hover:shadow-glow-sm transition-shadow"
              >
                <Mail className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            © {currentYear} Skill Journey. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-text-muted hover:text-text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-text-muted hover:text-text-primary transition-colors">Terms of Service</Link>
            <Link href="/refund" className="text-text-muted hover:text-text-primary transition-colors">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-text-muted hover:text-accent transition-colors text-sm">
        {children}
      </Link>
    </li>
  )
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center text-text-muted hover:text-white hover:bg-accent hover:shadow-glow-sm transition-all"
    >
      {icon}
    </a>
  )
}
