
import { useState } from 'react'

export default function DeviceForm({ onSubmit, onCancel, initialData }) {
    const [formData, setFormData] = useState({
        deviceCode: initialData?.deviceCode || '',
        deviceName: initialData?.deviceName || '',
        location: initialData?.location || '',
    })

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        onSubmit(formData)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1">
                    Device Code
                </label>
                <input
                    type="text"
                    name="deviceCode"
                    value={formData.deviceCode}
                    onChange={handleChange}
                    placeholder="DEV-501"
                    required
                    className="w-full border rounded-lg px-3 py-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Device Name
                </label>
                <input
                    type="text"
                    name="deviceName"
                    value={formData.deviceName}
                    onChange={handleChange}
                    placeholder="Temperature Sensor 501"
                    required
                    className="w-full border rounded-lg px-3 py-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Location
                </label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Warehouse A"
                    required
                    className="w-full border rounded-lg px-3 py-2"
                />
            </div>

            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 rounded-lg border"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white"
                >
                    {initialData ? 'Update Device' : 'Register Device'}
                </button>
            </div>
        </form>
    )
}


