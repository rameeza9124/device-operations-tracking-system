
import { Client } from '@stomp/stompjs'

export const connectWebSocket = ({
                                     onEvent,
                                     onDeviceUpdate,
                                     onIncidentUpdate
                                 }) => {
    const client = new Client({
        brokerURL: 'ws://localhost:8080/ws',
        reconnectDelay: 5000,

        onConnect: () => {
            console.log('WebSocket connected')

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
