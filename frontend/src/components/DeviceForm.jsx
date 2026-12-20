import { useState } from 'react'

const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15'

const labelClass = 'block text-sm font-medium text-slate-700 mb-1.5'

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
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div>
                    <label htmlFor="deviceCode" className={labelClass}>
                        Device Code
                    </label>
                    <input
                        id="deviceCode"
                        type="text"
                        name="deviceCode"
                        value={formData.deviceCode}
                        onChange={handleChange}
                        placeholder="DEV-501"
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="deviceName" className={labelClass}>
                        Device Name
                    </label>
                    <input
                        id="deviceName"
                        type="text"
                        name="deviceName"
                        value={formData.deviceName}
                        onChange={handleChange}
                        placeholder="Temperature Sensor 501"
                        required
                        className={inputClass}
                    />
                </div>

                <div>
                    <label htmlFor="location" className={labelClass}>
                        Location
                    </label>
                    <input
                        id="location"
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Warehouse A"
                        required
                        className={inputClass}
                    />
                </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                >
                    {initialData ? 'Update Device' : 'Register Device'}
                </button>
            </div>
        </form>
    )
}

