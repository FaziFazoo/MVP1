import { CheckCircle2, Info, XCircle } from 'lucide-react'

export interface ToastState {
  id: number
  message: string
  tone?: 'success' | 'error' | 'info'
}

export function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
  const Icon =
    toast.tone === 'error' ? XCircle : toast.tone === 'success' ? CheckCircle2 : Info
  const tone =
    toast.tone === 'error'
      ? 'border-red-400/30 bg-red-500'
      : toast.tone === 'success'
        ? 'border-emerald-300/30 bg-emerald-600'
        : 'border-white/15 bg-navy-900'

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[4.75rem] z-[90] flex justify-center px-4">
      <button
        type="button"
        onClick={onClose}
        className={`pointer-events-auto flex animate-card-in items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-extrabold text-white shadow-2xl backdrop-blur ${tone}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{toast.message}</span>
      </button>
    </div>
  )
}
