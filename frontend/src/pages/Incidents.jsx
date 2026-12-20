import { useEffect, useState } from 'react'
import { getAllIncidents, getIncidentsByStatus, acknowledgeIncident, resolveIncident} from '../services/incidentService'
import Badge from '../components/Badge'
import { Loading, ErrorBox, EmptyState, PageHeader } from '../components/Feedback.jsx'

const thClass = 'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500'

export default function Incidents() {
    const [incidents, setIncidents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')

    const handleAcknowledge = async (id) => {
        try {
            await acknowledgeIncident(id)
            await handleStatusChange(statusFilter)
        } catch (err) {
            console.error(err)
            setError('Failed to acknowledge incident.')
        }
    }

    const handleResolve = async (id) => {
        try {
            await resolveIncident(id)
            await handleStatusChange(statusFilter)
        } catch (err) {
            console.error(err)
            setError('Failed to resolve incident.')
        }
    }
    const handleStatusChange = async (status) => {
        setStatusFilter(status)

        try {
            const data = status === 'ALL'
                ? await getAllIncidents()
                : await getIncidentsByStatus(status)

            setIncidents(data)
        } catch (err) {
            console.error(err)
            setError('Failed to filter incidents.')
        }
    }
    useEffect(() => {
        const fetchIncidents = async () => {
            try {
                const data = await getAllIncidents()
                setIncidents(data)
            } catch (err) {
                console.error(err)
                setError('Failed to load incidents.')
            } finally {
                setLoading(false)
            }
        }

        fetchIncidents()
    }, [])

    if (loading) return <Loading label="Loading incidents..." />
    if (error) return <ErrorBox message={error} />

    return (
        <div>
            <PageHeader
                title="Incident Management"
                subtitle="Acknowledge and resolve issues raised by your rules."
            >
                <select
                    value={statusFilter}
                    onChange={(event) => handleStatusChange(event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15"
                >
                    <option value="ALL">All Incidents</option>
                    <option value="OPEN">Open</option>
                    <option value="ACKNOWLEDGED">Acknowledged</option>
                    <option value="RESOLVED">Resolved</option>
                </select>
            </PageHeader>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">
                            <th className={thClass}>ID</th>
                            <th className={thClass}>Device</th>
                            <th className={thClass}>Rule</th>
                            <th className={thClass}>Severity</th>
                            <th className={thClass}>Occurrences</th>
                            <th className={thClass}>Status</th>
                            <th className={thClass}>Created At</th>
                            <th className={`${thClass} text-right`}>Actions</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                        {incidents.map((incident) => (
                            <tr
                                key={incident.incidentId}
                                className="text-sm transition-colors hover:bg-slate-50"
                            >
                                <td className="px-4 py-4 font-semibold text-slate-900">#{incident.incidentId}</td>
                                <td className="px-4 py-4 text-slate-700">{incident.deviceCode}</td>
                                <td className="px-4 py-4 text-slate-700">{incident.ruleName}</td>
                                <td className="px-4 py-4"><Badge value={incident.severity} /></td>
                                <td className="px-4 py-4 text-slate-700">
                                    <span className="inline-flex min-w-[1.75rem] justify-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold">
                                        {incident.occurrenceCount}
                                    </span>
                                </td>
                                <td className="px-4 py-4"><Badge value={incident.status} /></td>
                                <td className="px-4 py-4 text-slate-600">{incident.createdAt}</td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        {incident.status === 'OPEN' && (
                                            <button
                                                onClick={() => handleAcknowledge(incident.incidentId)}
                                                className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
                                            >
                                                Acknowledge
                                            </button>
                                        )}

                                        {incident.status !== 'RESOLVED' && (
                                            <button
                                                onClick={() => handleResolve(incident.incidentId)}
                                                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                                            >
                                                Resolve
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {incidents.length === 0 && (
                        <EmptyState message="No incidents found." />
                    )}
                </div>
            </div>
        </div>
    )
}

