import { useEffect, useState } from 'react'
import { getAllEvents } from '../services/eventService'

function Events() {
    const [events, setEvents] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await getAllEvents()
                setEvents(data)
            } catch (err) {
                console.error(err)
                setError('Failed to load events.')
            } finally {
                setLoading(false)
            }
        }

        fetchEvents()
    }, [])

    if (loading) return <p>Loading events...</p>
    if (error) return <p className="text-red-600">{error}</p>

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Live Events</h1>

            <div className="bg-white rounded-xl border p-6 overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                    <tr className="border-b text-sm text-slate-500">
                        <th className="py-3">Event ID</th>
                        <th>Device</th>
                        <th>Event Type</th>
                        <th>Payload</th>
                        <th>Event Time</th>
                        <th>Received At</th>
                    </tr>
                    </thead>

                    <tbody>
                    {events.map((event) => (
                        <tr key={event.id} className="border-b text-sm">
                            <td className="py-4 font-medium">{event.eventId}</td>
                            <td>{event.deviceCode}</td>
                            <td>{event.eventType}</td>
                            <td>
                                <code>{event.payload}</code>
                            </td>
                            <td>{event.eventTimestamp}</td>
                            <td>{event.receivedAt}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {events.length === 0 && (
                    <p className="py-6 text-center text-slate-500">
                        No events recorded.
                    </p>
                )}
            </div>
        </div>
    )
}

export default Events