import { BrowserRouter, Routes, Route } from 'react-router-dom'

import DashboardLayout from './layouts/DashboardLayout'

import Dashboard from './pages/Dashboard'
import Devices from './pages/Devices'
import Events from './pages/Events'
import Incidents from './pages/Incidents'
import Rules from './pages/Rules'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<DashboardLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/devices" element={<Devices />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/incidents" element={<Incidents />} />
                    <Route path="/rules" element={<Rules />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

