'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { CldUploadWidget } from 'next-cloudinary'
import { CheckCircle2, UploadCloud, AlertCircle, Copy, Image as ImageIcon } from 'lucide-react'
import { toast } from 'sonner'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

interface PaymentFormProps {
  courseId: string
  amount: number
}

const PAYMENT_METHODS = [
  { id: 'bkash', name: 'bKash', color: '#E2136E', instruction: 'Send Money to 01700000000 (Personal)' },
  { id: 'nagad', name: 'Nagad', color: '#ED1C24', instruction: 'Send Money to 01700000000 (Personal)' },
  { id: 'rocket', name: 'Rocket', color: '#8C1515', instruction: 'Send Money to 01700000000-0 (Personal)' },
  { id: 'bank', name: 'Bank Transfer', color: '#3B82F6', instruction: 'DBBL Acc: 123.456.7890 (Skill Journey)' },
]

export default function PaymentForm({ courseId, amount }: PaymentFormProps) {
  const router = useRouter()
  const [method, setMethod] = useState('bkash')
  const [transactionId, setTransactionId] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [proofImageId, setProofImageId] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const activeMethod = PAYMENT_METHODS.find(m => m.id === method)!

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text.replace(/[^0-9]/g, ''))
    toast.success('Number copied to clipboard')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (transactionId.length < 3) return toast.error('Enter a valid Transaction ID')
    if (phoneNumber.length < 10) return toast.error('Enter a valid Phone Number')

    setIsSubmitting(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          paymentMethod: method,
          transactionId,
          phoneNumber,
          proofImageId: proofImageId || undefined,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit payment request')
      }

      toast.success('Payment submitted successfully! Waiting for admin approval.')
      router.push('/dashboard?payment_success=true')
    } catch (err: any) {
      toast.error(err.message)
      setIsSubmitting(false)
    }
  }

  return (
    <Card padding="lg" className="w-full max-w-xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Complete Payment</h2>
        <p className="text-text-muted">You are paying <span className="text-accent font-bold">৳{amount.toLocaleString()}</span> for this course.</p>
      </div>

      {/* Method Selection */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {PAYMENT_METHODS.map(m => (
          <button
            key={m.id}
            onClick={() => setMethod(m.id)}
            className={`
              relative py-3 px-2 rounded-xl border flex flex-col items-center gap-2 transition-all
              ${method === m.id 
                ? 'bg-white/10 border-white/30 shadow-glow-sm' 
                : 'bg-surface border-border hover:bg-white/5'}
            `}
          >
            {method === m.id && (
              <div className="absolute top-1.5 right-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              </div>
            )}
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs"
              style={{ backgroundColor: m.color }}
            >
              {m.name[0]}
            </div>
            <span className={`text-xs font-medium ${method === m.id ? 'text-white' : 'text-text-muted'}`}>
              {m.name}
            </span>
          </button>
        ))}
      </div>

      {/* Instructions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={method}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="p-4 rounded-xl border border-accent/20 bg-accent/5 mb-8 flex items-start justify-between gap-4"
        >
          <div>
            <div className="text-xs text-text-muted uppercase tracking-wider font-semibold mb-1">Instruction</div>
            <div className="text-text-primary font-medium">{activeMethod.instruction}</div>
            <div className="text-sm text-text-muted mt-1">Amount to send: ৳{amount}</div>
          </div>
          <button 
            onClick={() => copyToClipboard(activeMethod.instruction)}
            className="p-2 rounded-lg bg-surface border border-border hover:bg-white/10 transition-colors text-text-secondary"
            title="Copy Number"
          >
            <Copy className="w-4 h-4" />
          </button>
        </motion.div>
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">Sender Phone Number / Acc No</label>
          <input
            type="text"
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            placeholder="e.g. 017XXXXXXXX"
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent transition-colors"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">Transaction ID</label>
          <input
            type="text"
            value={transactionId}
            onChange={e => setTransactionId(e.target.value)}
            placeholder="e.g. 9BXXXXXXX"
            className="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text-primary font-mono focus:outline-none focus:border-accent transition-colors uppercase"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1.5">Payment Screenshot (Optional)</label>
          
          <CldUploadWidget
            signatureEndpoint="/api/sign-cloudinary-params"
            onSuccess={(result: any) => {
              setProofImageId(result.info.public_id)
              toast.success('Screenshot uploaded')
            }}
          >
            {({ open }) => (
              <button
                type="button"
                onClick={() => open()}
                className={`
                  w-full border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-3 transition-colors
                  ${proofImageId ? 'border-success/50 bg-success/5' : 'border-border bg-surface hover:border-accent/50 hover:bg-white/5'}
                `}
              >
                {proofImageId ? (
                  <>
                    <ImageIcon className="w-8 h-8 text-success" />
                    <span className="text-sm font-medium text-success">Screenshot attached successfully!</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-8 h-8 text-text-muted" />
                    <span className="text-sm font-medium text-text-secondary">Click to upload screenshot</span>
                    <span className="text-xs text-text-muted">JPG, PNG up to 5MB</span>
                  </>
                )}
              </button>
            )}
          </CldUploadWidget>
        </div>

        <div className="pt-4 border-t border-border mt-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <p className="text-xs text-text-muted leading-relaxed">
            Please double check your Transaction ID before submitting. Admin verification usually takes 10-30 minutes during business hours.
          </p>
        </div>

        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={isSubmitting}
          className="mt-4"
        >
          Submit Payment Request
        </Button>
      </form>
    </Card>
  )
}
