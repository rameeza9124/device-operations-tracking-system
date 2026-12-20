
import { useEffect, useState } from 'react'
import { getAllDevices } from '../services/deviceService'
import { getAllIncidents } from '../services/incidentService'
import { getAllEvents } from '../services/eventService'

export default function Dashboard() {
    const [devices, setDevices] = useState([])
    const [incidents, setIncidents] = useState([])
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [deviceData, incidentData, eventData] = await Promise.all([
                    getAllDevices(),
                    getAllIncidents(),
                    getAllEvents()
                ])

                setDevices(deviceData)
                setIncidents(incidentData)
                setEvents(eventData)
            } catch (err) {
                console.error(err)
                setError('Failed to load dashboard data.')
            } finally {
                setLoading(false)
            }
        }

        fetchDashboardData()
    }, [])

    const totalDevices = devices.length
    const onlineDevices = devices.filter(
        device => device.status === 'ONLINE'
    ).length
    const offlineDevices = devices.filter(
        device => device.status === 'OFFLINE'
    ).length
    const openIncidents = incidents.filter(
        incident => incident.status === 'OPEN'
    ).length

    const stats = [
        { title: 'Total Devices', value: totalDevices },
        { title: 'Online Devices', value: onlineDevices },
        { title: 'Offline Devices', value: offlineDevices },
        { title: 'Open Incidents', value: openIncidents },
    ]

    const onlinePercentage = totalDevices > 0
        ? (onlineDevices / totalDevices) * 100
        : 0

    const offlinePercentage = totalDevices > 0
        ? (offlineDevices / totalDevices) * 100
        : 0

    const recentEvents = events.slice(0, 5)
    const recentIncidents = incidents.slice(0, 5)

    if (loading) return <p>Loading dashboard...</p>
    if (error) return <p className="text-red-600">{error}</p>

    return (
        <div className="w-full space-y-8">

            {/* Dashboard Heading */}
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    Operations Overview
                </h1>
                <p className="text-slate-600 mt-1">
                    Monitor your devices and system activity.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
                    >
                        <p className="text-sm font-medium text-slate-600">
                            {stat.title}
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-3">
                            {stat.value}
                        </h2>
                    </div>
                ))}
            </div>

            {/* Device Status Overview */}
            <div className="w-full bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                    Device Status Overview
                </h2>

                <div className="space-y-5">
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">
                                Online
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                                {onlineDevices} / {totalDevices}
                            </span>
                        </div>

                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-green-500 rounded-full"
                                style={{ width: `${onlinePercentage}%` }}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">
                                Offline
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                                {offlineDevices} / {totalDevices}
                            </span>
                        </div>

                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-red-500 rounded-full"
                                style={{ width: `${offlinePercentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Events */}
            <div className="w-full min-w-0 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-5">
                    Recent Events
                </h2>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left table-fixed">
                        <thead>
                        <tr className="border-b text-sm text-slate-700 font-semibold">
                            <th className="py-3 px-3 w-[18%]">Device</th>
                            <th className="py-3 px-3 w-[20%]">Event Type</th>
                            <th className="py-3 px-3 w-[32%]">Payload</th>
                            <th className="py-3 px-3 w-[30%]">Received At</th>
                        </tr>
                        </thead>

                        <tbody>
                        {recentEvents.length > 0 ? (
                            recentEvents.map((event) => (
                                <tr
                                    key={event.id}
                                    className="border-b last:border-0 text-sm"
                                >
                                    <td className="py-4 px-3 text-slate-700 break-words">
                                        {event.deviceCode}
                                    </td>
                                    <td className="py-4 px-3 text-slate-700 break-words">
                                        {event.eventType}
                                    </td>
                                    <td className="py-4 px-3 text-slate-700 break-all">
                                        {event.payload}
                                    </td>
                                    <td className="py-4 px-3 text-slate-700">
                                        {new Date(event.receivedAt).toLocaleString()}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="py-6 text-center text-slate-500">
                                    No recent events found.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Recent Incidents */}
            <div className="w-full min-w-0 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-5">
                    Recent Incidents
                </h2>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left table-fixed">
                        <thead>
                        <tr className="border-b text-sm text-slate-700 font-semibold">
                            <th className="py-3 px-3 w-[15%]">Device</th>
                            <th className="py-3 px-3 w-[20%]">Issue</th>
                            <th className="py-3 px-3 w-[15%]">Severity</th>
                            <th className="py-3 px-3 w-[30%]">Created At</th>
                            <th className="py-3 px-3 w-[20%]">Status</th>
                        </tr>
                        </thead>

                        <tbody>
                        {recentIncidents.length > 0 ? (
                            recentIncidents.map((incident) => (
                                <tr
                                    key={incident.incidentId}
                                    className="border-b last:border-0 text-sm"
                                >
                                    <td className="py-4 px-3 font-medium text-slate-700">
                                        {incident.deviceCode}
                                    </td>

                                    <td className="py-4 px-3 text-slate-700 break-words">
                                        {incident.ruleName}
                                    </td>

                                    <td className="py-4 px-3">
                                            <span className={
                                                incident.severity === 'CRITICAL'
                                                    ? 'text-red-600 font-semibold'
                                                    : incident.severity === 'HIGH'
                                                        ? 'text-orange-600 font-semibold'
                                                        : 'text-yellow-600 font-semibold'
                                            }>
                                                {incident.severity}
                                            </span>
                                    </td>

                                    <td className="py-4 px-3 text-slate-700">
                                        {new Date(incident.createdAt).toLocaleString()}
                                    </td>

                                    <td className="py-4 px-3 text-slate-700">
                                        {incident.status}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="py-6 text-center text-slate-500">
                                    No recent incidents found.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    )
}
