
import { useEffect, useState } from 'react'
import { getAllDevices, registerDevice, updateDevice} from '../services/deviceService'
import DeviceForm from '../components/DeviceForm'

function Devices() {
    const [devices, setDevices] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [formError, setFormError] = useState('')
    const [editingDevice, setEditingDevice] = useState(null)

    const fetchDevices = async () => {
        try {
            const data = await getAllDevices()
            setDevices(data)
        } catch (err) {
            setError('Failed to load devices.')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchDevices()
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
                err.response?.data || 'Failed to register device.'
            )
        }
    }

    if (loading) {
        return <p>Loading devices...</p>
    }

    if (error) {
        return <p className="text-red-600">{error}</p>
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Device Management</h1>

                <button
                    onClick={() => {
                        setFormError('')
                        setShowForm(!showForm)
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    {showForm ? 'Close Form' : 'Register Device'}
                </button>
            </div>

            {(showForm || editingDevice) && (
                <div className="bg-white rounded-xl border p-6 mb-6">
                    <h2 className="text-lg font-semibold mb-4">
                        {editingDevice ? 'Edit Device' : 'Register New Device'}
                    </h2>

                    {formError && (
                        <p className="text-red-600 mb-4">{formError}</p>
                    )}

                    <DeviceForm
                        initialData={editingDevice}
                        onSubmit={handleRegister}
                        onCancel={() => {
                            setShowForm(false)
                            setEditingDevice(null)
                        }}
                    />
                </div>
            )}

            <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                        <tr className="border-b text-sm text-slate-500">
                            <th className="py-3">Device Code</th>
                            <th>Device Name</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Last Contact</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {devices.map((device) => (
                            <tr key={device.id} className="border-b text-sm">
                                <td className="py-4 font-medium">{device.deviceCode}</td>
                                <td>{device.deviceName}</td>
                                <td>{device.location}</td>
                                <td>{device.status}</td>
                                <td>{device.lastContactAt || 'Never'}</td>
                                <td>
                                    {/*<button onClick={() => setEditingDevice(device)} className="text-blue-600 hover:underline">*/}
                                    {/*    Edit*/}
                                    {/*</button>*/}
                                    <button
                                        onClick={() => {
                                            setEditingDevice(device)
                                            console.log('Selected device:', device)
                                        }}
                                        className="text-blue-600 hover:underline"
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    {devices.length === 0 && (
                        <p className="py-6 text-center text-slate-500">
                            No devices registered.
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Devices
