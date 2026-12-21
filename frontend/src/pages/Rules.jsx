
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

const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15'

const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700'

const thClass =
    'px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500'

export default function Rules() {
    const [rules, setRules] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [showCreateModal, setShowCreateModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)

    const [editingRuleId, setEditingRuleId] = useState(null)
    const [saving, setSaving] = useState(false)

    const [formData, setFormData] = useState(initialFormData)

    // Initial rules loading
    useEffect(() => {
        let ignore = false

        const loadRules = async () => {
            try {
                const data = await getAllRules()

                if (!ignore) {
                    setRules(data)
                    setError('')
                }
            } catch (err) {
                console.error(err)

                if (!ignore) {
                    setError('Failed to load rules.')
                }
            } finally {
                if (!ignore) {
                    setLoading(false)
                }
            }
        }

        loadRules()

        return () => {
            ignore = true
        }
    }, [])

    // Refresh rules after create, update or delete
    const fetchRules = async () => {
        try {
            const data = await getAllRules()
            setRules(data)
            setError('')
        } catch (err) {
            console.error(err)
            setError('Failed to refresh rules.')
        }
    }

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

    // Delete rule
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
                <label className={labelClass}>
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
                    className={inputClass}
                    placeholder="e.g. High Temperature"
                />
            </div>

            <div>
                <label className={labelClass}>
                    Condition Type
                </label>

                <select
                    value={formData.conditionType}
                    onChange={(e) => setFormData({
                        ...formData,
                        conditionType: e.target.value
                    })}
                    className={inputClass}
                >
                    <option value="GREATER_THAN">Greater Than</option>
                    <option value="LESS_THAN">Less Than</option>
                    <option value="NO_REPORT">No Report</option>
                </select>
            </div>

            {formData.conditionType === 'NO_REPORT' ? (
                <div>
                    <label className={labelClass}>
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
                        className={inputClass}
                        placeholder="e.g. 30"
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className={labelClass}>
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
                            className={inputClass}
                            placeholder="temperature"
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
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
                            className={inputClass}
                            placeholder="e.g. 40"
                        />
                    </div>
                </div>
            )}

            <div>
                <label className={labelClass}>
                    Severity
                </label>

                <select
                    value={formData.severity}
                    onChange={(e) => setFormData({
                        ...formData,
                        severity: e.target.value
                    })}
                    className={inputClass}
                >
                    <option value="WARNING">Warning</option>
                    <option value="CRITICAL">Critical</option>
                </select>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                <input
                    type="checkbox"
                    checked={formData.enabled}
                    onChange={(e) => setFormData({
                        ...formData,
                        enabled: e.target.checked
                    })}
                    className="h-4 w-4 rounded border-slate-300 accent-indigo-600"
                />
                Enable this rule
            </label>
        </>
    )

    // Modal footer
    const renderFormActions = (modalType) => (
        <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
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
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
                Cancel
            </button>

            <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:opacity-50"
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
        <div className="w-full">

            {/* Create Rule Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900">
                                Create Rule
                            </h2>

                            <button
                                type="button"
                                disabled={saving}
                                onClick={() => setShowCreateModal(false)}
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-2xl leading-none text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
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
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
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
                                className="flex h-8 w-8 items-center justify-center rounded-lg text-2xl leading-none text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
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
            <PageHeader
                title="Rules Management"
                subtitle="Configure and monitor device alert conditions."
            >
                <button
                    onClick={() => {
                        setFormData(initialFormData)
                        setError('')
                        setShowCreateModal(true)
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                >
                    <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 5v14M5 12h14"
                        />
                    </svg>
                    Create Rule
                </button>
            </PageHeader>

            {/* Error message */}
            {error && (
                <div className="mb-6">
                    <ErrorBox message={error} />
                </div>
            )}

            {/* Rules Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-6 py-5">
                    <h2 className="text-lg font-semibold text-slate-900">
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
                            <tr className="border-b border-slate-200">
                                <th className={thClass}>Rule Name</th>
                                <th className={thClass}>Event Type</th>
                                <th className={thClass}>Condition</th>
                                <th className={thClass}>Threshold / Duration</th>
                                <th className={thClass}>Severity</th>
                                <th className={thClass}>Status</th>
                                <th className={`${thClass} text-right`}>Actions</th>
                            </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                            {rules.map((rule) => (
                                <tr
                                    key={rule.id}
                                    className="transition-colors hover:bg-slate-50"
                                >
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                                        {rule.ruleName}
                                    </td>

                                    <td className="px-6 py-4 text-sm">
                                            <span className="rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
                                                {rule.eventType}
                                            </span>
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
                                        <Badge value={rule.severity} />
                                    </td>

                                    <td className="px-6 py-4">
                                        <Badge value={rule.enabled ? 'Enabled' : 'Disabled'} />
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(rule)}
                                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:border-indigo-200 hover:bg-indigo-50"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDeleteRule(rule.id)}
                                                className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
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
