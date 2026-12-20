
const VARIANTS = {
    ONLINE: { box: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20', dot: 'bg-emerald-500' },
    OFFLINE: { box: 'bg-rose-50 text-rose-700 ring-rose-600/20', dot: 'bg-rose-500' },

    OPEN: { box: 'bg-rose-50 text-rose-700 ring-rose-600/20', dot: 'bg-rose-500' },
    ACKNOWLEDGED: { box: 'bg-amber-50 text-amber-700 ring-amber-600/20', dot: 'bg-amber-500' },
    RESOLVED: { box: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20', dot: 'bg-emerald-500' },

    CRITICAL: { box: 'bg-red-50 text-red-700 ring-red-600/20', dot: 'bg-red-500' },
    WARNING: { box: 'bg-amber-50 text-amber-700 ring-amber-600/20', dot: 'bg-amber-500' },
    HIGH: { box: 'bg-orange-50 text-orange-700 ring-orange-600/20', dot: 'bg-orange-500' },
    MEDIUM: { box: 'bg-yellow-50 text-yellow-700 ring-yellow-600/20', dot: 'bg-yellow-500' },
    LOW: { box: 'bg-sky-50 text-sky-700 ring-sky-600/20', dot: 'bg-sky-500' },

    ENABLED: { box: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20', dot: 'bg-emerald-500' },
    DISABLED: { box: 'bg-slate-100 text-slate-600 ring-slate-500/20', dot: 'bg-slate-400' }
}

const FALLBACK = {
    box: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    dot: 'bg-slate-400'
}

export default function Badge({ value, children }) {
    const actualValue = value ?? children
    const displayValue = actualValue == null || actualValue === ''
        ? 'UNKNOWN'
        : String(actualValue)

    const variant = VARIANTS[displayValue.toUpperCase()] || FALLBACK

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${variant.box}`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${variant.dot}`} />
            {displayValue}
        </span>
    )
}
