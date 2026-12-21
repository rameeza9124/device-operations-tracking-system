
import { useEffect, useState } from 'react'
import {
    getAllDevices,
    registerDevice,
    updateDevice
} from '../services/deviceService'
import DeviceForm from '../components/DeviceForm'
import Badge from '../components/Badge'
import {
    Loading,
    ErrorBox,
    EmptyState,
    PageHeader
} from '../components/Feedback.jsx'

const thClass =
    'px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500'

export default function Devices() {
    const [devices, setDevices] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [formError, setFormError] = useState('')
    const [editingDevice, setEditingDevice] = useState(null)

    // Used when refreshing after registering or editing a device.
    const fetchDevices = async () => {
        try {
            const data = await getAllDevices()
            setDevices(data)
            setError('')
        } catch (err) {
            setError('Failed to load devices.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    // Initial data loading.
    useEffect(() => {
        let ignore = false

        const loadDevices = async () => {
            try {
                const data = await getAllDevices()

                if (!ignore) {
                    setDevices(data)
                    setError('')
                }
            } catch (err) {
                console.error(err)

                if (!ignore) {
                    setError('Failed to load devices.')
                }
            } finally {
                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadDevices()

        return () => {
            ignore = true
        }
    }, [])

    const handleRegister = async (deviceData) => {
        try {
            setFormError('')

            if (editingDevice) {
                await updateDevice(editingDevice.id, deviceData)
            } else {
                await registerDevice(deviceData)
            }

            setShowForm(false)
            setEditingDevice(null)

            await fetchDevices()
        } catch (err) {
            setFormError(
                err.response?.data || 'Failed to save device.'
            )
        }
    }

    if (loading) {
        return <Loading label="Loading devices..." />
    }

    if (error) {
        return <ErrorBox message={error} />
    }

    return (
        <div>
            <PageHeader
                title="Device Management"
                subtitle="Register, edit and monitor your connected devices."
            >
                <button
                    onClick={() => {
                        setFormError('')
                        setShowForm(!showForm)
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                >
                    {!showForm && (
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2.5"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 5v14M5 12h14"
                            />
                        </svg>
                    )}

                    {showForm ? 'Close Form' : 'Register Device'}
                </button>
            </PageHeader>

            {(showForm || editingDevice) && (
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-5 text-lg font-semibold text-slate-900">
                        {editingDevice
                            ? 'Edit Device'
                            : 'Register New Device'}
                    </h2>

                    {formError && (
                        <div className="mb-5">
                            <ErrorBox message={String(formError)} />
                        </div>
                    )}

                    <DeviceForm
                        key={editingDevice?.id ?? 'new'}
                        initialData={editingDevice}
                        onSubmit={handleRegister}
                        onCancel={() => {
                            setShowForm(false)
                            setEditingDevice(null)
                            setFormError('')
                        }}
                    />
                </div>
            )}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200">
                            <th className={thClass}>Device Code</th>
                            <th className={thClass}>Device Name</th>
                            <th className={thClass}>Location</th>
                            <th className={thClass}>Status</th>
                            <th className={thClass}>Last Contact</th>
                            <th className={`${thClass} text-right`}>
                                Actions
                            </th>
                        </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                        {devices.map((device) => (
                            <tr
                                key={device.id}
                                className="text-sm transition-colors hover:bg-slate-50"
                            >
                                <td className="px-4 py-4 font-semibold text-slate-900">
                                    {device.deviceCode}
                                </td>

                                <td className="px-4 py-4 text-slate-700">
                                    {device.deviceName}
                                </td>

                                <td className="px-4 py-4 text-slate-600">
                                    {device.location}
                                </td>

                                <td className="px-4 py-4">
                                    <Badge value={device.status} />
                                </td>

                                <td className="px-4 py-4 text-slate-600">
                                    {device.lastContactAt || 'Never'}
                                </td>

                                <td className="px-4 py-4 text-right">
                                    <button
                                        onClick={() => {
                                            setEditingDevice(device)
                                            setShowForm(false)
                                            setFormError('')
                                        }}
                                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:border-indigo-200 hover:bg-indigo-50"
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {devices.length === 0 && (
                        <EmptyState message="No devices registered." />
                    )}
                </div>
            </div>
        </div>
    )
}
