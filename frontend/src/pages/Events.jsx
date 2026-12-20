import { useEffect, useState } from 'react'
import { getAllEvents } from '../services/eventService'
import { Loading, ErrorBox, EmptyState, PageHeader } from '../components/Feedback.jsx'

const thClass = 'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500'

export default function Events() {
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

    if (loading) return <Loading label="Loading events..." />
    if (error) return <ErrorBox message={error} />

    return (
        <div>
            <PageHeader
                title="Live Events"
                subtitle="Every event received from your devices."
            >
                <span className="inline-flex items-center gap-2 self-start rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 sm:self-auto">
                    {events.length} events
                </span>
            </PageHeader>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">
                            <th className={thClass}>Event ID</th>
                            <th className={thClass}>Device</th>
                            <th className={thClass}>Event Type</th>
                            <th className={thClass}>Payload</th>
                            <th className={thClass}>Event Time</th>
                            <th className={thClass}>Received At</th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                        {events.map((event) => (
                            <tr key={event.id} className="text-sm transition-colors hover:bg-slate-50">
                                <td className="px-4 py-4 font-semibold text-slate-900">{event.eventId}</td>
                                <td className="px-4 py-4 text-slate-700">{event.deviceCode}</td>
                                <td className="px-4 py-4">
                                    <span className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
                                        {event.eventType}
                                    </span>
                                </td>
                                <td className="px-4 py-4">
                                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-700">
                                        {event.payload}
                                    </code>
                                </td>
                                <td className="px-4 py-4 text-slate-600">{event.eventTimestamp}</td>
                                <td className="px-4 py-4 text-slate-600">{event.receivedAt}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {events.length === 0 && (
                        <EmptyState message="No events recorded." />
                    )}
                </div>
            </div>
        </div>
    )
}

