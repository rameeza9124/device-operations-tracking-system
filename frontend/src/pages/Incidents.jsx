import { useEffect, useState } from 'react'
import { getAllIncidents, getIncidentsByStatus, acknowledgeIncident, resolveIncident} from '../services/incidentService'

function Incidents() {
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
                console.log(data)
                console.log('Incident data:', data)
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

    if (loading) return <p>Loading incidents...</p>
    if (error) return <p className="text-red-600">{error}</p>

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Incident Management</h1>

                <select
                    value={statusFilter}
                    onChange={(event) => handleStatusChange(event.target.value)}
                    className="border rounded-lg px-3 py-2 bg-white"
                >
                    <option value="ALL">All Incidents</option>
                    <option value="OPEN">Open</option>
                    <option value="ACKNOWLEDGED">Acknowledged</option>
                    <option value="RESOLVED">Resolved</option>
                </select>
            </div>

            <div className="bg-white rounded-xl border p-6 overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                    <tr className="border-b text-sm text-slate-500">
                        <th className="py-3">ID</th>
                        <th>Device</th>
                        <th>Rule</th>
                        <th>Severity</th>
                        <th>Occurrences</th>
                        <th>Status</th>
                        <th>Created At</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {incidents.map((incident) => (

                        <tr key={incident.incidentId}
                            className="border-b text-sm">
                            <td className="py-4">{incident.incidentId}</td>
                            <td>{incident.deviceCode}</td>
                            <td>{incident.ruleName}</td>
                            <td>{incident.severity}</td>
                            <td className="py-4 text-sm text-slate-700">{incident.occurrenceCount}</td>
                            <td>{incident.status}</td>
                            <td>{incident.createdAt}</td>
                            <td className="py-4">
                                {incident.status === 'OPEN' && (
                                    <button
                                        onClick={() => handleAcknowledge(incident.incidentId)}
                                        className="text-blue-600 mr-3"
                                    >
                                        Acknowledge
                                    </button>
                                )}

                                {incident.status !== 'RESOLVED' && (
                                    <button
                                        onClick={() => handleResolve(incident.incidentId)}
                                        className="text-red-600"
                                    >
                                        Resolve
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {incidents.length === 0 && (
                    <p className="py-6 text-center text-slate-500">
                        No incidents found.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Incidents