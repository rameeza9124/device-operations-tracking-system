
import { useEffect, useState } from 'react'
import {
    getAllRules,
    createRule,
    updateRule,
    deleteRule
} from '../services/ruleService'

import Badge from '../components/Badge'
import {
    Loading,
    ErrorBox,
    EmptyState,
    PageHeader
} from '../components/Feedback.jsx'

const initialFormData = {
    ruleName: '',
    eventType: 'TEMPERATURE',
    conditionType: 'GREATER_THAN',
    fieldName: 'temperature',
    threshold: '',
    durationSeconds: '',
    severity: 'CRITICAL',
    enabled: true
}

export default function Rules() {
    const [rules, setRules] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [showCreateModal, setShowCreateModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)

    const [editingRuleId, setEditingRuleId] = useState(null)
    const [saving, setSaving] = useState(false)

    const [formData, setFormData] = useState(initialFormData)

    // Fetch all rules
    const fetchRules = async () => {
        try {
            const data = await getAllRules()
            setRules(data)
            setError('')
        } catch (err) {
            console.error(err)
            setError('Failed to load rules.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchRules()
    }, [])

    // Prepare request payload
    const buildPayload = () => ({
        ...formData,

        threshold: formData.conditionType === 'NO_REPORT'
            ? null
            : Number(formData.threshold),

        durationSeconds: formData.conditionType === 'NO_REPORT'
            ? Number(formData.durationSeconds)
            : null,

        eventType: formData.conditionType === 'NO_REPORT'
            ? 'DEVICE_ACTIVITY'
            : 'TEMPERATURE',

        fieldName: formData.conditionType === 'NO_REPORT'
            ? null
            : formData.fieldName
    })

    // Create rule
    const handleCreateRule = async (e) => {
        e.preventDefault()

        try {
            setSaving(true)
            setError('')

            await createRule(buildPayload())

            setShowCreateModal(false)
            setFormData(initialFormData)

            await fetchRules()
        } catch (err) {
            console.error(err)
            setError(
                err.response?.data?.message ||
                'Failed to create rule.'
            )
        } finally {
            setSaving(false)
        }
    }

    // Open edit modal with existing rule data
    const openEditModal = (rule) => {
        setEditingRuleId(rule.id)

        setFormData({
            ruleName: rule.ruleName,
            eventType: rule.eventType,
            conditionType: rule.conditionType,
            fieldName: rule.fieldName || 'temperature',
            threshold: rule.threshold ?? '',
            durationSeconds: rule.durationSeconds ?? '',
            severity: rule.severity,
            enabled: rule.enabled
        })

        setError('')
        setShowEditModal(true)
    }

    // Update rule
    const handleEditRule = async (e) => {
        e.preventDefault()

        try {
            setSaving(true)
            setError('')

            await updateRule(editingRuleId, buildPayload())

            setShowEditModal(false)
            setEditingRuleId(null)
            setFormData(initialFormData)

            await fetchRules()
        } catch (err) {
            console.error(err)
            setError(
                err.response?.data?.message ||
                'Failed to update rule.'
            )
        } finally {
            setSaving(false)
        }
    }

    const handleDeleteRule = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this rule? This action cannot be undone.'
        )

        if (!confirmed) return

        try {
            setError('')

            await deleteRule(id)
            await fetchRules()
        } catch (err) {
            console.error(err)
            setError(
                err.response?.data?.message ||
                'Failed to delete rule.'
            )
        }
    }

    // Shared form fields
    const renderFormFields = () => (
        <>
            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Rule Name
                </label>

                <input
                    type="text"
                    required
                    value={formData.ruleName}
                    onChange={(e) => setFormData({
                        ...formData,
                        ruleName: e.target.value
                    })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    placeholder="e.g. High Temperature"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Condition Type
                </label>

                <select
                    value={formData.conditionType}
                    onChange={(e) => setFormData({
                        ...formData,
                        conditionType: e.target.value
                    })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                    <option value="GREATER_THAN">Greater Than</option>
                    <option value="LESS_THAN">Less Than</option>
                    <option value="NO_REPORT">No Report</option>
                </select>
            </div>

            {formData.conditionType === 'NO_REPORT' ? (
                <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">
                        Duration (seconds)
                    </label>

                    <input
                        type="number"
                        min="1"
                        required
                        value={formData.durationSeconds}
                        onChange={(e) => setFormData({
                            ...formData,
                            durationSeconds: e.target.value
                        })}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        placeholder="e.g. 30"
                    />
                </div>
            ) : (
                <>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Field Name
                        </label>

                        <input
                            type="text"
                            required
                            value={formData.fieldName}
                            onChange={(e) => setFormData({
                                ...formData,
                                fieldName: e.target.value
                            })}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            placeholder="temperature"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">
                            Threshold
                        </label>

                        <input
                            type="number"
                            step="any"
                            required
                            value={formData.threshold}
                            onChange={(e) => setFormData({
                                ...formData,
                                threshold: e.target.value
                            })}
                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            placeholder="e.g. 40"
                        />
                    </div>
                </>
            )}

            <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                    Severity
                </label>

                <select
                    value={formData.severity}
                    onChange={(e) => setFormData({
                        ...formData,
                        severity: e.target.value
                    })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                    <option value="WARNING">Warning</option>
                    <option value="CRITICAL">Critical</option>
                </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                    type="checkbox"
                    checked={formData.enabled}
                    onChange={(e) => setFormData({
                        ...formData,
                        enabled: e.target.checked
                    })}
                    className="h-4 w-4"
                />
                Enable this rule
            </label>
        </>
    )

    // Modal footer
    const renderFormActions = (modalType) => (
        <div className="flex justify-end gap-3 pt-4">
            <button
                type="button"
                disabled={saving}
                onClick={() => {
                    if (modalType === 'create') {
                        setShowCreateModal(false)
                    } else {
                        setShowEditModal(false)
                        setEditingRuleId(null)
                    }

                    setFormData(initialFormData)
                    setError('')
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
                Cancel
            </button>

            <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
                {saving
                    ? 'Saving...'
                    : modalType === 'create'
                        ? 'Create Rule'
                        : 'Save Changes'}
            </button>
        </div>
    )

    if (loading) {
        return <Loading label="Loading rules..." />
    }

    if (error && rules.length === 0) {
        return <ErrorBox message={error} />
    }

    return (
        <div className="w-full space-y-6">

            {/* Error message */}
            {error && (
                <ErrorBox message={error} />
            )}

            {/* Create Rule Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Create Rule
                            </h2>

                            <button
                                type="button"
                                disabled={saving}
                                onClick={() => setShowCreateModal(false)}
                                className="text-2xl text-slate-400 hover:text-slate-700"
                            >
                                &times;
                            </button>
                        </div>

                        <form
                            onSubmit={handleCreateRule}
                            className="space-y-4"
                        >
                            {renderFormFields()}
                            {renderFormActions('create')}
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Rule Modal */}
            {showEditModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Edit Rule
                            </h2>

                            <button
                                type="button"
                                disabled={saving}
                                onClick={() => {
                                    setShowEditModal(false)
                                    setEditingRuleId(null)
                                }}
                                className="text-2xl text-slate-400 hover:text-slate-700"
                            >
                                &times;
                            </button>
                        </div>

                        <form
                            onSubmit={handleEditRule}
                            className="space-y-4"
                        >
                            {renderFormFields()}
                            {renderFormActions('edit')}
                        </form>
                    </div>
                </div>
            )}

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <PageHeader
                    title="Rules Management"
                    subtitle="Configure and monitor device alert conditions."
                />

                <button
                    onClick={() => {
                        setFormData(initialFormData)
                        setError('')
                        setShowCreateModal(true)
                    }}
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    + Create Rule
                </button>
            </div>

            {/* Rules Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 px-6 py-4">
                    <h2 className="text-lg font-bold text-slate-900">
                        Configured Rules
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {rules.length} rules configured
                    </p>
                </div>

                {rules.length === 0 ? (
                    <EmptyState message="No rules have been configured yet." />
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[900px] text-left">
                            <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Rule Name
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Event Type
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Condition
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Threshold / Duration
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Severity
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Status
                                </th>

                                <th className="px-6 py-4 text-xs font-semibold uppercase text-slate-500">
                                    Actions
                                </th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                            {rules.map(rule => (
                                <tr
                                    key={rule.id}
                                    className="hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                                        {rule.ruleName}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-700">
                                        {rule.eventType}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-700">
                                        {rule.conditionType}

                                        {rule.fieldName && (
                                            <span className="block text-xs text-slate-400">
                                                    Field: {rule.fieldName}
                                                </span>
                                        )}
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-700">
                                        {rule.threshold != null
                                            ? rule.threshold
                                            : rule.durationSeconds != null
                                                ? `${rule.durationSeconds} seconds`
                                                : '—'}
                                    </td>

                                    <td className="px-6 py-4">
                                        <Badge>
                                            {rule.severity}
                                        </Badge>
                                    </td>

                                    <td className="px-6 py-4">
                                        <Badge>
                                            {rule.enabled ? 'Enabled' : 'Disabled'}
                                        </Badge>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(rule)}
                                                className="rounded-lg border border-blue-200 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteRule(rule.id)}
                                                className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
