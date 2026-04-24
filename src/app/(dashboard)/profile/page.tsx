import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { auth } from '@/lib/auth'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { User, Mail, Phone, Shield } from 'lucide-react'

export default async function ProfilePage() {
  const session = await auth()
  
  if (!session?.user) {
    redirect('/auth/login')
  }

  const payload = await getPayload({ config: configPromise })

  const user = await payload.findByID({
    collection: 'users',
    id: session.user.id!,
  })

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Profile Settings</h1>
        <p className="text-text-muted">Manage your account details and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left: Avatar & Basic Info */}
        <div className="md:col-span-1 space-y-6">
          <Card padding="md" className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-accent-gradient flex items-center justify-center font-bold text-3xl text-white shadow-glow mb-4">
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <h3 className="text-lg font-bold text-text-primary">{user.name}</h3>
            <p className="text-sm text-text-muted mb-4">{user.role}</p>
            <Button variant="outline" size="sm" fullWidth>Change Avatar</Button>
          </Card>
          
          <Card padding="md">
            <h4 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-accent" /> Security
            </h4>
            <div className="space-y-3">
              <Button variant="ghost" size="sm" fullWidth className="justify-start">Change Password</Button>
              <Button variant="ghost" size="sm" fullWidth className="justify-start text-danger hover:text-white hover:bg-danger/20">Delete Account</Button>
            </div>
          </Card>
        </div>

        {/* Right: Edit Form */}
        <div className="md:col-span-2">
          <Card padding="lg">
            <h3 className="text-xl font-bold text-text-primary mb-6">Personal Information</h3>
            
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      type="text"
                      defaultValue={user.name as string}
                      className="w-full pl-9 pr-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                      type="email"
                      defaultValue={user.email as string}
                      disabled
                      className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-xl text-text-muted opacity-60 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="tel"
                    defaultValue={user.phone as string}
                    className="w-full pl-9 pr-4 py-2.5 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Bio</label>
                <textarea
                  rows={4}
                  defaultValue={(user.bio as string) || ''}
                  placeholder="Tell us a little about yourself..."
                  className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-text-primary focus:outline-none focus:border-accent resize-none"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <Button type="button" size="lg" className="shadow-glow-sm">Save Changes</Button>
              </div>
            </form>
          </Card>
        </div>

      </div>
    </div>
  )
}
