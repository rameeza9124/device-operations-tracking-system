import api from './api'

export const getAllIncidents = async () => {
    const response = await api.get('/api/incidents')
    return response.data
}

export const getIncidentsByStatus = async (status) => {
    const response = await api.get(`/api/incidents/status/${status}`)
    return response.data
}

export const acknowledgeIncident = async (id) => {
    const response = await api.put(`/api/incidents/${id}/acknowledge`)
    return response.data
}

export const resolveIncident = async (id) => {
    const response = await api.put(`/api/incidents/${id}/resolve`)
    return response.data
}