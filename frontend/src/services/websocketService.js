
import { Client } from '@stomp/stompjs'

export const connectWebSocket = ({
                                     onEvent,
                                     onDeviceUpdate,
                                     onIncidentUpdate,
                                     onConnectionChange
                                 }) => {
    const client = new Client({

        brokerURL: import.meta.env.VITE_WS_URL || 'ws://localhost:8080/ws',
        reconnectDelay: 5000,

        onConnect: () => {
            console.log('WebSocket connected')

            onConnectionChange?.(true)

            client.subscribe('/topic/events', (message) => {
                onEvent?.(JSON.parse(message.body))
            })

            client.subscribe('/topic/devices', (message) => {
                onDeviceUpdate?.(JSON.parse(message.body))
            })

            client.subscribe('/topic/incidents', (message) => {
                onIncidentUpdate?.(JSON.parse(message.body))
            })
        },

        onDisconnect: () => {
            onConnectionChange?.(false)
        },

        onWebSocketClose: () => {
            console.log('WebSocket connection closed')
            onConnectionChange?.(false)
        },

        onStompError: (frame) => {
            console.error('STOMP error:', frame.headers['message'])
        },

        onWebSocketError: (error) => {
            console.error('WebSocket error:', error)
        }
    })

    client.activate()

    return client
}
