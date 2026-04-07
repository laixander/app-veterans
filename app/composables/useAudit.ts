import { LazyDetailsList, LazyInfoSlideover, LazyConfirmationModal, UBadge, LazyUCard } from '#components'
import type { AuditLog, AuditAction } from '~/types/audit'
import { AUDIT_LOGS_STORAGE_KEY, AUDIT_ARCHIVE_STORAGE_KEY, AUDIT_TABLE_COLUMNS } from '~/constants/audit'

export function useAudit() {
    const auditLogs = useState<AuditLog[]>('audit_logs', () => [])
    const archivedLogs = useState<AuditLog[]>('audit_logs_archive', () => [])
    const search = ref('')
    const isLoading = ref(true)

    // ── Composables ────────────────────────────────────────
    const overlay = useOverlay()
    const confirmModal = overlay.create(LazyConfirmationModal)
    const infoSlideover = overlay.create(LazyInfoSlideover)
    const { formatDate } = useAppFormatter()

    // ── Computed ───────────────────────────────────────────
    const filteredLogs = computed(() => {
        return filterAndSort(auditLogs.value, search.value)
    })

    const filteredArchivedLogs = computed(() => {
        return filterAndSort(archivedLogs.value, search.value)
    })

    function filterAndSort(list: AuditLog[], query: string) {
        let result = list
        const q = query.toLowerCase()

        if (q) {
            result = result.filter(log =>
                log.action.toLowerCase().includes(q) ||
                log.module.toLowerCase().includes(q) ||
                log.target.toLowerCase().includes(q) ||
                log.user.toLowerCase().includes(q) ||
                log.details.toLowerCase().includes(q)
            )
        }

        return [...result].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    }

    function persist() {
        saveToStorage(AUDIT_LOGS_STORAGE_KEY, auditLogs.value)
        saveToStorage(AUDIT_ARCHIVE_STORAGE_KEY, archivedLogs.value)
    }

    function addLog(action: AuditAction, module: string, target: string, details: string, metadata?: Record<string, any>) {
        const newLog: AuditLog = {
            id: crypto.randomUUID(),
            timestamp: new Date().toISOString(),
            action,
            module,
            target,
            user: 'System', // Placeholder for now
            details,
            metadata
        }
        auditLogs.value.unshift(newLog)
        persist()
    }

    function clearLogs() {
        auditLogs.value = []
        persist()
    }

    function deleteLogs(ids: string[]) {
        auditLogs.value = auditLogs.value.filter(log => !ids.includes(log.id))
        persist()
    }

    function archiveLogs(ids: string[]) {
        const toArchive = auditLogs.value.filter(log => ids.includes(log.id))
        auditLogs.value = auditLogs.value.filter(log => !ids.includes(log.id))
        archivedLogs.value.unshift(...toArchive)
        persist()
    }

    function restoreLogs(ids: string[]) {
        const toRestore = archivedLogs.value.filter(log => ids.includes(log.id))
        archivedLogs.value = archivedLogs.value.filter(log => !ids.includes(log.id))
        auditLogs.value.unshift(...toRestore)
        persist()
    }

    function permanentlyDeleteLogs(ids: string[]) {
        const deletedLogs = archivedLogs.value.filter(log => ids.includes(log.id))
        
        if (deletedLogs.length > 0) {
            const headers = Object.keys(deletedLogs[0] || {}).join(',')
            const values = deletedLogs.map(log => 
                Object.values(log).map(v => {
                    if (v === null || v === undefined) return '""'
                    if (typeof v === 'object') return `"${JSON.stringify(v).replace(/"/g, '""')}"`
                    return `"${String(v).replace(/"/g, '""')}"`
                }).join(',')
            ).join('\n')
            const csvContent = headers + '\n' + values

            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.setAttribute('href', url)
            link.setAttribute('download', `deleted_audit_logs_${new Date().toISOString().split('T')[0]}.csv`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)
        }

        archivedLogs.value = archivedLogs.value.filter(log => !ids.includes(log.id))
        persist()
        
        addLog('DELETE', 'Audit', 'Permanent Deletion', `Permanently deleted ${ids.length} archived audit logs.`)
    }

    // ── UI Helpers ─────────────────────────────────────────
    function openView(log: AuditLog) {
        infoSlideover.open({
            title: 'Audit Log Details',
            description: `Viewing log for action ${log.action} on ${log.module}`,
            content: () => h('div', { class: 'space-y-6' }, [
                h(LazyDetailsList, {
                    title: 'Log Information',
                    items: [
                        { label: 'Timestamp', value: formatDate(log.timestamp) },
                        { label: 'Action', value: log.action },
                        { label: 'Module', value: log.module },
                        { label: 'Target', value: log.target },
                        { label: 'Performed By', value: log.user }
                    ]
                }),
                h('div', [
                    h('h3', { class: 'text-sm font-semibold mb-3 text-muted uppercase tracking-wider' }, 'Details'),
                    h(LazyUCard, { variant: 'subtle', ui: { body: 'sm:p-4' }, class: 'rounded-xl' }, [
                        h('p', { class: 'text-sm whitespace-pre-wrap' }, log.details)
                    ])
                ]),
                log.metadata ? h('div', [
                    h('h3', { class: 'text-sm font-semibold mb-3 text-muted uppercase tracking-wider' }, 'Metadata'),
                    h(LazyUCard, { variant: 'subtle', ui: { body: 'sm:p-4' }, class: 'rounded-xl' }, [
                        h('pre', { class: 'text-xs overflow-auto' }, JSON.stringify(log.metadata, null, 2))
                    ])
                ]) : null
            ])
        })
    }


    // ── Confirmation Methods ───────────────────────────────
    function confirmArchive(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Archive Log' : 'Archive Logs',
            description: `Are you sure you want to archive ${ids.length === 1 ? 'this log' : ids.length + ' logs'}? This will move them to the historical archive.`,
            confirmLabel: 'Archive',
            confirmColor: 'warning',
            onConfirm: () => archiveLogs(ids),
        })
    }

    function confirmRestore(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Restore Log' : 'Restore Logs',
            description: `Are you sure you want to restore ${ids.length === 1 ? 'this log' : ids.length + ' logs'}? This will move them back to the active audit log view.`,
            confirmLabel: 'Restore',
            confirmColor: 'success',
            onConfirm: () => restoreLogs(ids),
        })
    }

    function confirmPermanentDelete(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Permanently Delete Log' : 'Permanently Delete Logs',
            description: `Are you sure you want to permanently delete ${ids.length === 1 ? 'this log' : ids.length + ' logs'}? This action cannot be undone and will purge the data from storage.`,
            confirmLabel: 'Permanently Delete',
            confirmColor: 'error',
            onConfirm: () => permanentlyDeleteLogs(ids),
        })
    }

    function getRowActions(log: AuditLog, isArchived = false) {
        if (isArchived) {
            return [
                [
                    {
                        label: 'View Details',
                        icon: 'i-lucide-eye',
                        onSelect: () => openView(log),
                    },
                    {
                        label: 'Restore',
                        icon: 'i-lucide-rotate-ccw',
                        color: 'success' as const,
                        onSelect: () => confirmRestore([log.id]),
                    },
                ],
                [
                    {
                        label: 'Permanently Delete',
                        icon: 'i-lucide-trash-2',
                        color: 'error' as const,
                        onSelect: () => confirmPermanentDelete([log.id]),
                    },
                ]
            ]
        }

        return [
            [
                {
                    label: 'View Details',
                    icon: 'i-lucide-eye',
                    onSelect: () => openView(log),
                },
                {
                    label: 'Archive',
                    icon: 'i-lucide-archive',
                    color: 'warning' as const,
                    onSelect: () => confirmArchive([log.id]),
                },
            ],
        ]
    }

    function getActionColor(action: AuditAction) {
        switch (action) {
            case 'CREATE': return 'success'
            case 'UPDATE': return 'info'
            case 'DELETE':
            case 'BULK_DELETE': return 'error'
            case 'LOGIN': return 'primary'
            case 'LOGOUT': return 'neutral'
            default: return 'neutral'
        }
    }

    // ── Lifecycle ──────────────────────────────────────────
    onMounted(() => {
        if (auditLogs.value.length === 0) {
            auditLogs.value = loadFromStorage<AuditLog[]>(AUDIT_LOGS_STORAGE_KEY, [])
        }
        if (archivedLogs.value.length === 0) {
            archivedLogs.value = loadFromStorage<AuditLog[]>(AUDIT_ARCHIVE_STORAGE_KEY, [])
        }
        isLoading.value = false
    })

    return {
        auditLogs,
        archivedLogs,
        search,
        filteredLogs,
        filteredArchivedLogs,
        isLoading,
        columns: AUDIT_TABLE_COLUMNS,
        addLog,
        clearLogs,
        deleteLogs,
        archiveLogs,
        restoreLogs,
        permanentlyDeleteLogs,
        confirmArchive,
        confirmRestore,
        confirmPermanentDelete,
        getRowActions,
        getActionColor,
        openView,
        persist
    }
}
