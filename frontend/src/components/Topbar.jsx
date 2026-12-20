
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
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
            <div>
                <h2 className="text-xl font-semibold text-slate-800">
                    {pageTitle}
                </h2>
                <p className="text-sm text-slate-500">
                    Device Operations Monitoring Platform
                </p>
            </div>

            <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
                <span className="text-sm text-slate-600">
          System Connected
        </span>
            </div>
        </header>
    )
}


