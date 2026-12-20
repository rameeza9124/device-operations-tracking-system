
import { createContext, useContext, useEffect, useState } from 'react'
import { connectWebSocket } from '../services/websocketService'

const BackendConnectionContext = createContext(null)

export function BackendConnectionProvider({ children }) {
    const [backendConnected, setBackendConnected] = useState(false)
    const [eventUpdate, setEventUpdate] = useState(null)
    const [deviceUpdate, setDeviceUpdate] = useState(null)
    const [incidentUpdate, setIncidentUpdate] = useState(null)

    useEffect(() => {
        const client = connectWebSocket({
            onEvent: (event) => setEventUpdate(event),
            onDeviceUpdate: (device) => setDeviceUpdate(device),
            onIncidentUpdate: (incident) => setIncidentUpdate(incident),
            onConnectionChange: setBackendConnected
        })

        return () => {
            client.deactivate()
        }
    }, [])

    return (
        <BackendConnectionContext.Provider
            value={{
                backendConnected,
                eventUpdate,
                deviceUpdate,
                incidentUpdate
            }}
        >
            {children}
        </BackendConnectionContext.Provider>
    )
}

export function useBackendConnection() {
    return useContext(BackendConnectionContext)
}
