import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

export default function DashboardLayout() {
    return (
        <div className="min-h-screen flex bg-slate-50">
            <Sidebar />

            <div className="flex-1 min-w-0 flex flex-col">
                <Topbar />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-7xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}
