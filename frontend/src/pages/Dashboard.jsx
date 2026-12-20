import { Outlet } from 'react-router-dom'

export default function Dashboard() {
    const stats = [
        { title: 'Total Devices', value: 500 },
        { title: 'Online Devices', value: 420 },
        { title: 'Offline Devices', value: 80 },
        { title: 'Open Incidents', value: 12 },
    ]

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800">
                    Operations Overview
                </h1>
                <p className="text-slate-500 mt-1">
                    Monitor your devices and system activity.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-xl p-6 shadow-sm border border-slate-200"
                    >
                        <p className="text-sm text-slate-500">
                            {stat.title}
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-3">
                            {stat.value}
                        </h2>
                    </div>
                ))}


                    <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <h2 className="text-lg font-semibold text-slate-800 mb-6">
                    Device Status Overview
                    </h2>

                    <div className="space-y-5">
                    <div>
                    <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-600">Online</span>
                    <span className="text-sm font-medium">420 / 500</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full w-[84%]"></div>
                    </div>
                    </div>

                    <div>
                    <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-600">Offline</span>
                    <span className="text-sm font-medium">80 / 500</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 rounded-full w-[16%]"></div>
                    </div>
                    </div>
                    </div>
                    </div>

            </div>
        </div>
    )
}

