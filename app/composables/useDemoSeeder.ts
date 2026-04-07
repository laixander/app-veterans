import { generateDemoOrganizations } from '~/constants/seeds/organizations'
import { generateDemoUsers } from '~/constants/seeds/users'
import { generateDemoAuditLogs, generateArchivedAuditLogs } from '~/constants/seeds/audit'
import { generateDemoActivities, generateArchivedActivities } from '~/constants/seeds/activity'
import { LazyConfirmationModal } from '#components'

export function useDemoSeeder() {
    const overlay = useOverlay()
    const confirmModal = overlay.create(LazyConfirmationModal)
    const toast = useToast()
    const { users, persist: persistUsers } = useUsers()
    const { rawOrganizations: organizations, persist: persistOrganizations } = useOrganizations()
    const { auditLogs, archivedLogs, persist: persistAudit } = useAudit()
    const { activities, archivedActivities, persist: persistActivity } = useActivity()

    // ── Computed ───────────────────────────────────────────
    const actions = computed(() => [
        [
            {
                label: 'Seed Organizations',
                icon: 'i-lucide-building',
                onSelect: () => confirmAction({
                    title: 'Seed Organizations',
                    description: 'Replace current organization data with demo entries?',
                    label: 'Seed Organizations',
                    action: () => {
                        seedOrganizations()
                        toast.add({ title: 'Organizations seeded.', color: 'success', icon: 'i-lucide-building' })
                    }
                }),
            },
            {
                label: 'Seed Users',
                icon: 'i-lucide-users',
                onSelect: () => confirmAction({
                    title: 'Seed Demo Users',
                    description: 'Replace current user data with demo entries?',
                    label: 'Seed Users',
                    action: () => {
                        seedUsers()
                        toast.add({ title: 'Demo users seeded.', color: 'success', icon: 'i-lucide-users' })
                    }
                }),
            },
            {
                label: 'Seed Audit Logs',
                icon: 'i-lucide-scroll-text',
                onSelect: () => confirmAction({
                    title: 'Seed Audit Logs',
                    description: 'Replace current audit logs with demo entries?',
                    label: 'Seed Audit',
                    action: () => {
                        seedAudit()
                        toast.add({ title: 'Audit logs seeded.', color: 'success', icon: 'i-lucide-scroll-text' })
                    }
                }),
            },
            {
                label: 'Seed Activities',
                icon: 'i-lucide-activity',
                onSelect: () => confirmAction({
                    title: 'Seed Activity Feed',
                    description: 'Replace current activity feed with demo entries?',
                    label: 'Seed Activity',
                    action: () => {
                        seedActivity()
                        toast.add({ title: 'Activity feed seeded.', color: 'success', icon: 'i-lucide-activity' })
                    }
                }),
            },
        ],
        [
            {
                label: 'Seed All Data',
                icon: 'i-lucide-database',
                onSelect: () => confirmAction({
                    title: 'Seed All Data',
                    description: 'Are you sure you want to seed all demo data? This will overwrite all existing local data.',
                    label: 'Seed All',
                    action: () => seedAll()
                }),
            },
            {
                label: 'Clear All Data',
                icon: 'i-lucide-trash-2',
                color: 'error' as const,
                onSelect: () => confirmAction({
                    title: 'Clear All Data',
                    description: 'Are you sure you want to clear all local data? This action cannot be undone.',
                    label: 'Clear Data',
                    color: 'error',
                    action: () => clearAll()
                }),
            },
        ],
    ])

    // ── Methods ────────────────────────────────────────────
    function seedOrganizations() {
        organizations.value = generateDemoOrganizations()
        persistOrganizations()
    }

    function seedUsers() {
        users.value = generateDemoUsers()
        persistUsers()
    }

    function seedAudit() {
        auditLogs.value = generateDemoAuditLogs()
        archivedLogs.value = generateArchivedAuditLogs()
        persistAudit()
    }

    function seedActivity() {
        activities.value = generateDemoActivities()
        archivedActivities.value = generateArchivedActivities()
        persistActivity()
    }

    function seedAll() {
        seedOrganizations()
        seedUsers()
        seedAudit()
        seedActivity()
        toast.add({ title: 'All demo data seeded successfully!', color: 'success', icon: 'i-lucide-database' })
    }

    function clearAll() {
        organizations.value = []
        users.value = []
        auditLogs.value = []
        archivedLogs.value = []
        activities.value = []
        archivedActivities.value = []

        persistOrganizations()
        persistUsers()
        persistAudit()
        persistActivity()

        if (import.meta.client) {
            localStorage.clear()
        }
        toast.add({ title: 'All local data cleared.', color: 'error', icon: 'i-lucide-trash-2' })
    }

    function confirmAction(options: { title: string, description: string, label: string, color?: any, action: () => void }) {
        confirmModal.open({
            title: options.title,
            description: options.description,
            confirmLabel: options.label,
            confirmColor: options.color || 'primary',
            onConfirm: options.action,
        })
    }



    return {
        actions,
        seedAll,
        clearAll,
    }
}
