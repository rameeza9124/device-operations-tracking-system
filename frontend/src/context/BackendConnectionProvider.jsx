
import { useEffect, useState } from 'react'
import BackendConnectionContext from './BackendConnectionContext'
import { connectWebSocket } from '../services/websocketService'

export default function BackendConnectionProvider({ children }) {
    const [backendConnected, setBackendConnected] = useState(false)
    const [eventUpdates, setEventUpdates] = useState([])
    const [deviceUpdates, setDeviceUpdates] = useState([])
    const [incidentUpdates, setIncidentUpdates] = useState([])

    useEffect(() => {
        const client = connectWebSocket({
            onEvent: (event) => {
                setEventUpdates(previous =>
                    [event, ...previous].slice(0, 100)
                )
            },

            onDeviceUpdate: (device) => {
                setDeviceUpdates(previous => [
                    device,
                    ...previous.filter(item => item.id !== device.id)
                ])
            },

            onIncidentUpdate: (incident) => {
                setIncidentUpdates(previous => [
                    incident,
                    ...previous.filter(
                        item => item.incidentId !== incident.incidentId
                    )
                ].slice(0, 100))
            },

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
                eventUpdates,
                deviceUpdates,
                incidentUpdates
            }}
        >
            {children}
        </BackendConnectionContext.Provider>
    )
}
