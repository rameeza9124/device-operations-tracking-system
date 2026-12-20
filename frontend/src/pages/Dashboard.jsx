import { useEffect, useState } from 'react'
import { getAllDevices } from '../services/deviceService'
import { getAllIncidents } from '../services/incidentService'
import { getAllEvents } from '../services/eventService'
import Badge from '../components/Badge'
import { Loading, EmptyState, PageHeader } from '../components/Feedback.jsx'
import { useBackendConnection } from '../context/BackendConnectionContext'

const icon = (d) => (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
)

const formatDate = (value) => (value ? new Date(value).toLocaleString() : '—')

const thClass = 'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500'

export default function Dashboard() {
    const {
        backendConnected,
        eventUpdate,
        deviceUpdate,
        incidentUpdate
    } = useBackendConnection()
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

    // Handle incoming event updates
    useEffect(() => {
        if (!eventUpdate) return

        setEvents(previous => [
            eventUpdate,
            ...previous.filter(event => event.eventId !== eventUpdate.eventId)
        ])
    }, [eventUpdate])

// Handle incoming device updates
    useEffect(() => {
        if (!deviceUpdate) return

        setDevices(previous =>
            previous.map(device =>
                device.id === deviceUpdate.id ? deviceUpdate : device
            )
        )
    }, [deviceUpdate])

// Handle incoming incident updates
    useEffect(() => {
        if (!incidentUpdate) return

        setIncidents(previous => {
            const exists = previous.some(
                incident => incident.incidentId === incidentUpdate.incidentId
            )

            if (exists) {
                return previous.map(incident =>
                    incident.incidentId === incidentUpdate.incidentId
                        ? incidentUpdate
                        : incident
                )
            }

            return [incidentUpdate, ...previous]
        })
    }, [incidentUpdate])

    useEffect(() => {
        if (!backendConnected) {
            setError('Backend connection lost. Waiting for reconnection...')
            return
        }

        const refreshDashboard = async () => {
            try {
                const [deviceData, incidentData, eventData] = await Promise.all([
                    getAllDevices(),
                    getAllIncidents(),
                    getAllEvents()
                ])

                setDevices(deviceData)
                setIncidents(incidentData)
                setEvents(eventData)
                setError('')
            } catch (err) {
                console.error('Dashboard refresh failed:', err)
                setError('Unable to refresh dashboard data. Backend may be unavailable.')
            }
        }

        refreshDashboard()
    }, [backendConnected])

    // useEffect(() => {
    //     const client = connectWebSocket({
    //
    //         onEvent: (newEvent) => {
    //             setEvents((previousEvents) => [
    //                 newEvent,
    //                 ...previousEvents.filter(
    //                     event => event.eventId !== newEvent.eventId
    //                 )
    //             ])
    //         },
    //
    //         onDeviceUpdate: (updatedDevice) => {
    //             setDevices((previousDevices) =>
    //                 previousDevices.map(device =>
    //                     device.id === updatedDevice.id
    //                         ? updatedDevice
    //                         : device
    //                 )
    //             )
    //         },
    //
    //         onIncidentUpdate: (updatedIncident) => {
    //             setIncidents((previousIncidents) => {
    //                 const exists = previousIncidents.some(
    //                     incident =>
    //                         incident.incidentId === updatedIncident.incidentId
    //                 )
    //
    //                 if (exists) {
    //                     return previousIncidents.map(incident =>
    //                         incident.incidentId === updatedIncident.incidentId
    //                             ? updatedIncident
    //                             : incident
    //                     )
    //                 }
    //
    //                 return [updatedIncident, ...previousIncidents]
    //             })
    //         },
    //
    //         onConnectionChange: async (connected) => {
    //             setBackendConnected(connected)
    //
    //             if (!connected) {
    //                 setError('Backend connection lost. Waiting for reconnection...')
    //                 return
    //             }
    //
    //             try {
    //                 const [deviceData, incidentData, eventData] = await Promise.all([
    //                     getAllDevices(),
    //                     getAllIncidents(),
    //                     getAllEvents()
    //                 ])
    //
    //                 setDevices(deviceData)
    //                 setIncidents(incidentData)
    //                 setEvents(eventData)
    //                 setError('')
    //             } catch (err) {
    //                 console.error('Dashboard refresh failed:', err)
    //                 setError('Unable to refresh dashboard data. Backend may be unavailable.')
    //             }
    //         }
    //     })
    //
    //     return () => {
    //         client.deactivate()
    //     }
    // }, [])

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
        {
            title: 'Total Devices',
            value: totalDevices,
            accent: 'bg-indigo-50 text-indigo-600',
            bar: 'from-indigo-500 to-blue-500',
            icon: icon('M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 7h10v10H7z'),
        },
        {
            title: 'Online Devices',
            value: onlineDevices,
            accent: 'bg-emerald-50 text-emerald-600',
            bar: 'from-emerald-500 to-green-400',
            icon: icon('M5 13l4 4L19 7'),
        },
        {
            title: 'Offline Devices',
            value: offlineDevices,
            accent: 'bg-rose-50 text-rose-600',
            bar: 'from-rose-500 to-red-400',
            icon: icon('M18.36 6.64A9 9 0 015.64 19.36M3 3l18 18M8.5 8.5a5 5 0 007 7'),
        },
        {
            title: 'Open Incidents',
            value: openIncidents,
            accent: 'bg-amber-50 text-amber-600',
            bar: 'from-amber-500 to-orange-400',
            icon: icon('M12 9v4m0 4h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z'),
        },
    ]

    const onlinePercentage = totalDevices > 0
        ? (onlineDevices / totalDevices) * 100
        : 0

    const offlinePercentage = totalDevices > 0
        ? (offlineDevices / totalDevices) * 100
        : 0

    const recentEvents = events.slice(0, 5)
    const recentIncidents = incidents.slice(0, 5)

    if (loading) return <Loading label="Loading dashboard..." />

    return (
        <div className="w-full space-y-8">

            {/* Dashboard Heading */}
            <PageHeader
                title="Operations Overview"
                subtitle="Monitor your devices and system activity."
            />
            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4">
                    <p className="font-semibold text-red-800">
                        Unable to load dashboard data
                    </p>
                    <p className="mt-1 text-sm text-red-700">
                        The backend may be unavailable. The dashboard will retry
                        automatically when the connection is restored.
                    </p>
                </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                    >
                        <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.bar}`} />

                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    {stat.title}
                                </p>
                                <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                                    {stat.value}
                                </h2>
                            </div>
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.accent}`}>
                                {stat.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Device Status Overview */}
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Device Status Overview
                    </h2>
                    <span className="text-sm text-slate-500">{totalDevices} devices total</span>
                </div>

                <div className="space-y-5">
                    <div>
                        <div className="mb-2 flex justify-between">
                            <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                                Online
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                                {onlineDevices} / {totalDevices}
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-700"
                                style={{ width: `${onlinePercentage}%` }}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="mb-2 flex justify-between">
                            <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                                Offline
                            </span>
                            <span className="text-sm font-semibold text-slate-900">
                                {offlineDevices} / {totalDevices}
                            </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-rose-500 to-red-400 transition-all duration-700"
                                style={{ width: `${offlinePercentage}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Events */}
            <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-900">Recent Events</h2>
                    <p className="text-sm text-slate-500">Latest activity reported by your devices</p>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left table-fixed">
                        <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">
                            <th className={`${thClass} w-[18%]`}>Device</th>
                            <th className={`${thClass} w-[20%]`}>Event Type</th>
                            <th className={`${thClass} w-[32%]`}>Payload</th>
                            <th className={`${thClass} w-[30%]`}>Received At</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                        {recentEvents.length > 0 ? (
                            recentEvents.map((event) => (
                                <tr
                                    key={event.id}
                                    className="text-sm transition-colors hover:bg-slate-50"
                                >
                                    <td className="px-4 py-4 font-medium text-slate-800 break-words">
                                        {event.deviceCode}
                                    </td>
                                    <td className="px-4 py-4 text-slate-700 break-words">
                                        <span className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
                                            {event.eventType}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 break-all">
                                        <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                                            {event.payload}
                                        </code>
                                    </td>
                                    <td className="px-4 py-4 text-slate-600">
                                        {formatDate(event.receivedAt)}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">
                                    <EmptyState message="No recent events found." />
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Recent Incidents */}
            <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-900">Recent Incidents</h2>
                    <p className="text-sm text-slate-500">Issues that need attention</p>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left table-fixed">
                        <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">
                            <th className={`${thClass} w-[15%]`}>Device</th>
                            <th className={`${thClass} w-[20%]`}>Issue</th>
                            <th className={`${thClass} w-[15%]`}>Severity</th>
                            <th className={`${thClass} w-[30%]`}>Created At</th>
                            <th className={`${thClass} w-[20%]`}>Status</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                        {recentIncidents.length > 0 ? (
                            recentIncidents.map((incident) => (
                                <tr
                                    key={incident.incidentId}
                                    className="text-sm transition-colors hover:bg-slate-50"
                                >
                                    <td className="px-4 py-4 font-medium text-slate-800">
                                        {incident.deviceCode}
                                    </td>

                                    <td className="px-4 py-4 text-slate-700 break-words">
                                        {incident.ruleName}
                                    </td>

                                    <td className="px-4 py-4">
                                        <Badge value={incident.severity} />
                                    </td>

                                    <td className="px-4 py-4 text-slate-600">
                                        {formatDate(incident.createdAt)}
                                    </td>

                                    <td className="px-4 py-4">
                                        <Badge value={incident.status} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">
                                    <EmptyState message="No recent incidents found." />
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

