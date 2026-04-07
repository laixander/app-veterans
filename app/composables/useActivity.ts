import type { Activity, ActivityType } from '~/types/activity'
import { ACTIVITY_STORAGE_KEY, ACTIVITY_ARCHIVE_STORAGE_KEY, ACTIVITY_TABLE_COLUMNS } from '~/constants/activity'
import { LazyDetailsList, LazyInfoSlideover, LazyConfirmationModal } from '#components'

export function useActivity() {
    const activities = useState<Activity[]>('activities', () => [])
    const archivedActivities = useState<Activity[]>('activities_archive', () => [])
    const search = ref('')
    const isLoading = ref(true)

    // ── Composables ────────────────────────────────────────
    const overlay = useOverlay()
    const confirmModal = overlay.create(LazyConfirmationModal)
    const infoSlideover = overlay.create(LazyInfoSlideover)
    const { formatDate } = useAppFormatter()

    // ── Computed ───────────────────────────────────────────
    const filteredActivities = computed(() => {
        return filterAndSort(activities.value, search.value)
    })

    const filteredArchivedActivities = computed(() => {
        return filterAndSort(archivedActivities.value, search.value)
    })

    function filterAndSort(list: Activity[], query: string) {
        let result = list
        const q = query.toLowerCase()

        if (q) {
            result = result.filter(act =>
                act.title.toLowerCase().includes(q) ||
                act.description.toLowerCase().includes(q) ||
                act.actor.toLowerCase().includes(q)
            )
        }

        return [...result].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    }

    function persist() {
        saveToStorage(ACTIVITY_STORAGE_KEY, activities.value)
        saveToStorage(ACTIVITY_ARCHIVE_STORAGE_KEY, archivedActivities.value)
    }

    function addActivity(type: ActivityType, title: string, description: string, actor: string, metadata?: Record<string, any>) {
        const newActivity: Activity = {
            id: crypto.randomUUID(),
            timestamp: new Date().toISOString(),
            type,
            title,
            description,
            actor,
            metadata
        }
        activities.value.unshift(newActivity)
        persist()
    }

    function deleteActivities(ids: string[]) {
        activities.value = activities.value.filter(act => !ids.includes(act.id))
        persist()
    }

    function archiveActivities(ids: string[]) {
        const toArchive = activities.value.filter(act => ids.includes(act.id))
        activities.value = activities.value.filter(act => !ids.includes(act.id))
        archivedActivities.value.unshift(...toArchive)
        persist()
    }

    function restoreActivities(ids: string[]) {
        const toRestore = archivedActivities.value.filter(act => ids.includes(act.id))
        archivedActivities.value = archivedActivities.value.filter(act => !ids.includes(act.id))
        activities.value.unshift(...toRestore)
        persist()
    }

    function permanentlyDeleteActivities(ids: string[]) {
        const deletedActivities = archivedActivities.value.filter(act => ids.includes(act.id))

        if (deletedActivities.length > 0) {
            const headers = Object.keys(deletedActivities[0] || {}).join(',')
            const values = deletedActivities.map(act =>
                Object.values(act).map(v => {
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
            link.setAttribute('download', `deleted_activities_${new Date().toISOString().split('T')[0]}.csv`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            URL.revokeObjectURL(url)
        }

        archivedActivities.value = archivedActivities.value.filter(act => !ids.includes(act.id))
        persist()

        const { addLog } = useAudit()
        addLog('DELETE', 'Activity', 'Permanent Deletion', `Permanently deleted ${ids.length} archived activities.`)
    }

    // ── UI Helpers ─────────────────────────────────────────
    function openView(activity: Activity) {
        infoSlideover.open({
            title: 'Activity Details',
            description: `Viewing activity: ${activity.title}`,
            content: () => h('div', { class: 'space-y-6' }, [
                h(LazyDetailsList, {
                    title: 'General Info',
                    items: [
                        { label: 'Timestamp', value: formatDate(activity.timestamp) },
                        { label: 'Type', value: activity.type, color: getTypeColor(activity.type) },
                        { label: 'Actor', value: activity.actor }
                    ]
                }),
                h('div', [
                    h('h3', { class: 'text-sm font-semibold mb-3 text-muted uppercase tracking-wider' }, 'Activity'),
                    h('div', { class: 'bg-muted dark:bg-muted/50 p-4 rounded-xl border border-default' }, [
                        h('p', { class: 'font-bold text-sm mb-1' }, activity.title),
                        h('p', { class: 'text-sm text-muted whitespace-pre-wrap' }, activity.description)
                    ])
                ]),
                activity.metadata ? h('div', [
                    h('h3', { class: 'text-sm font-semibold mb-3 text-muted uppercase tracking-wider' }, 'Metadata'),
                    h('pre', { class: 'bg-muted dark:bg-muted/50 p-4 rounded-xl border border-default text-xs overflow-auto' }, JSON.stringify(activity.metadata, null, 2))
                ]) : null
            ])
        })
    }


    // ── Confirmation Methods ───────────────────────────────
    function confirmArchive(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Archive Activity' : 'Archive Activities',
            description: `Are you sure you want to archive ${ids.length === 1 ? 'this activity' : ids.length + ' activities'}? This will move them to the historical archive.`,
            confirmLabel: 'Archive',
            confirmColor: 'warning',
            onConfirm: () => archiveActivities(ids),
        })
    }

    function confirmRestore(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Restore Activity' : 'Restore Activities',
            description: `Are you sure you want to restore ${ids.length === 1 ? 'this activity' : ids.length + ' activities'}? This will move them back to the active activity feed.`,
            confirmLabel: 'Restore',
            confirmColor: 'success',
            onConfirm: () => restoreActivities(ids),
        })
    }

    function confirmPermanentDelete(ids: string[]) {
        confirmModal.open({
            title: ids.length === 1 ? 'Permanently Delete Activity' : 'Permanently Delete Activities',
            description: `Are you sure you want to permanently delete ${ids.length === 1 ? 'this activity' : ids.length + ' activities'}? This action cannot be undone and will purge the data from storage.`,
            confirmLabel: 'Permanently Delete',
            confirmColor: 'error',
            onConfirm: () => permanentlyDeleteActivities(ids),
        })
    }

    function getRowActions(activity: Activity, isArchived = false) {
        if (isArchived) {
            return [
                [
                    {
                        label: 'View Details',
                        icon: 'i-lucide-eye',
                        onSelect: () => openView(activity),
                    },
                    {
                        label: 'Restore',
                        icon: 'i-lucide-rotate-ccw',
                        color: 'success' as const,
                        onSelect: () => confirmRestore([activity.id]),
                    },
                ],
                [
                    {
                        label: 'Permanently Delete',
                        icon: 'i-lucide-trash-2',
                        color: 'error' as const,
                        onSelect: () => confirmPermanentDelete([activity.id]),
                    },
                ]
            ]
        }

        return [
            [
                {
                    label: 'View Details',
                    icon: 'i-lucide-eye',
                    onSelect: () => openView(activity),
                },
                {
                    label: 'Archive',
                    icon: 'i-lucide-archive',
                    onSelect: () => confirmArchive([activity.id]),
                },
            ],
        ]
    }

    function getTypeColor(type: ActivityType) {
        switch (type) {
            case 'success': return 'success'
            case 'info': return 'info'
            case 'warning': return 'warning'
            case 'error': return 'error'
            default: return 'neutral'
        }
    }

    // ── Lifecycle ──────────────────────────────────────────
    onMounted(() => {
        if (activities.value.length === 0) {
            activities.value = loadFromStorage<Activity[]>(ACTIVITY_STORAGE_KEY, [])
        }
        if (archivedActivities.value.length === 0) {
            archivedActivities.value = loadFromStorage<Activity[]>(ACTIVITY_ARCHIVE_STORAGE_KEY, [])
        }
        isLoading.value = false
    })

    return {
        activities,
        archivedActivities,
        search,
        filteredActivities,
        filteredArchivedActivities,
        isLoading,
        columns: ACTIVITY_TABLE_COLUMNS,
        addActivity,
        deleteActivities,
        archiveActivities,
        restoreActivities,
        permanentlyDeleteActivities,
        confirmArchive,
        confirmRestore,
        confirmPermanentDelete,
        getRowActions,
        getTypeColor,
        openView,
        persist
    }
}
