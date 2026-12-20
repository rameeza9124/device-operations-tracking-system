import { useLocation } from 'react-router-dom'

const pageTitles = {
    '/': 'Dashboard',
    '/devices': 'Device Management',
    '/events': 'Live Events',
    '/incidents': 'Incident Management',
    '/rules': 'Rules Management',
}

export default function Topbar() {
    const location = useLocation()
    const pageTitle = pageTitles[location.pathname] || 'Dashboard'

    return (
        <header className="sticky top-0 z-10 h-20 bg-white/80 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="min-w-0">
                <h2 className="truncate text-xl font-semibold text-slate-800">
                    {pageTitle}
                </h2>
                <p className="hidden sm:block text-sm text-slate-500">
                    Device Operations Monitoring Platform
                </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-sm font-medium text-emerald-700">System Connected</span>
            </div>
        </header>
    )
}


