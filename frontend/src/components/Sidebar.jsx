import { NavLink } from 'react-router-dom'

const icon = (d) => (
    <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
)

const navigation = [
    { name: 'Dashboard', path: '/', icon: icon('M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10') },
    { name: 'Devices', path: '/devices', icon: icon('M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7z') },
    { name: 'Events', path: '/events', icon: icon('M13 10V3L4 14h7v7l9-11h-7z') },
    { name: 'Incidents', path: '/incidents', icon: icon('M12 9v4m0 4h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z') },
    { name: 'Rules', path: '/rules', icon: icon('M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4') },
]

export default function Sidebar() {
    return (
        <aside className="sticky top-0 h-screen w-20 lg:w-64 shrink-0 flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white px-3 lg:px-5 py-6 border-r border-slate-800">
            <div className="mb-10 flex items-center gap-3 px-1 lg:px-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-lg shadow-indigo-900/40">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12a7 7 0 0114 0M8.5 12a3.5 3.5 0 017 0M12 12v.01M4 19h16" />
                    </svg>
                </div>
                <div className="hidden lg:block">
                    <h1 className="text-lg font-bold leading-tight tracking-tight">DeviceOps</h1>
                    <p className="text-xs text-slate-400">Operations Platform</p>
                </div>
            </div>

            <p className="hidden lg:block px-3 mb-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                Menu
            </p>

            <nav className="space-y-1.5">
                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        title={item.name}
                        className={({ isActive }) =>
                            `group flex items-center justify-center lg:justify-start gap-3 rounded-xl px-3 lg:px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                            }`
                        }
                    >
                        {item.icon}
                        <span className="hidden lg:inline">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto hidden lg:block rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold text-slate-300">Real-time monitoring</p>
                <p className="mt-1 text-xs text-slate-500">
                    Track devices, events and incidents in one place.
                </p>
            </div>
        </aside>
    )
}
