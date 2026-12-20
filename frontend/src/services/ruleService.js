import api from './api'

export const getAllRules = async () => {
    const response = await api.get('/api/rules')
    return response.data
}

export const createRule = async (ruleData) => {
    const response = await api.post('/api/rules', ruleData)
    return response.data
}

export const updateRule = async (id, ruleData) => {
    const response = await api.put(`/api/rules/${id}`, ruleData)
    return response.data
}

export const deleteRule = async (id) => {
    const response = await api.delete(`/api/rules/${id}`)
    return response.data
}