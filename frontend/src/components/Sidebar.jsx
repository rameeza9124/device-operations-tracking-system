
import { NavLink } from 'react-router-dom'

const navigation = [
    { name: 'Dashboard', path: '/' },
    { name: 'Devices', path: '/devices' },
    { name: 'Events', path: '/events' },
    { name: 'Incidents', path: '/incidents' },
    { name: 'Rules', path: '/rules' },
]

export default function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-slate-950 text-white p-6">
            <div className="mb-10">
                <h1 className="text-2xl font-bold">DeviceOps</h1>
                <p className="text-sm text-slate-400 mt-1">
                    Operations Platform
                </p>
            </div>

            <nav className="space-y-2">
                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            `block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-blue-600 text-white'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}


