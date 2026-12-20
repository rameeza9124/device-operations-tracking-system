import { useLocation } from 'react-router-dom'
import { useBackendConnection } from '../context/BackendConnectionContext'

const pageTitles = {
    '/': 'Dashboard',
    '/devices': 'Devices',
    '/events': 'Events',
    '/incidents': 'Incidents',
    '/rules': 'Rules',
}

export default function Topbar() {
    const location = useLocation()
    const pageTitle = pageTitles[location.pathname] || 'Dashboard'

    const { backendConnected } = useBackendConnection()

    return (
        <header className="sticky top-0 z-10 h-16 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb (page headings live inside each page) */}
            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
                <span className="hidden sm:inline text-slate-500">DeviceOps</span>
                <svg className="hidden sm:block h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
                <span className="truncate font-semibold text-slate-800">{pageTitle}</span>
            </nav>

            <div className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${
                backendConnected
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-red-200 bg-red-50'
            }`}>
                <span className="relative flex h-2.5 w-2.5">
                    {backendConnected && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        backendConnected ? 'bg-emerald-500' : 'bg-red-500'
                    }`} />
                </span>

                <span className={`text-sm font-medium ${
                    backendConnected ? 'text-emerald-700' : 'text-red-700'
                }`}>
                    {backendConnected ? 'Backend Connected' : 'Backend Disconnected'}
                </span>
            </div>
        </header>
    )
}
