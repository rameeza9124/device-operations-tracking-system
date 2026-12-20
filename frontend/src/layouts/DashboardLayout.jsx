
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function DashboardLayout() {
    return (
        <div className="min-h-screen flex bg-slate-100">
            <Sidebar />

            <div className="flex-1 min-w-0">
                <Topbar />

                <main className="p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout
