import api from './api'

export const getAllEvents = async () => {
    const response = await api.get('/api/events')
    return response.data
}