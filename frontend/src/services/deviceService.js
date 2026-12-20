
import api from './api'

export const getAllDevices = async () => {
    const response = await api.get('/Auth')
    return response.data
}

export const registerDevice = async (deviceData) => {
    const response = await api.post('/Auth/register', deviceData)
    return response.data
}

export const updateDevice = async (id, deviceData) => {
    const response = await api.put(`/Auth/${id}`, deviceData)
    return response.data
}