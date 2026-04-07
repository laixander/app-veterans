import { h } from 'vue'
import { LazyModal, LazyConfirmationModal, LazyDynamicField, LazyInfoSlideover, LazyDetailsList, LazyUserProfileHeader, UAvatar, UBadge } from '#components'
import type { User } from '~/types/user'
import { USERS_STORAGE_KEY, USER_FORM_CONFIG, USER_TABLE_COLUMNS, getDefaultUserFormData } from '~/constants/users'

export function useUsers() {
    // ── Composables ────────────────────────────────────────
    const overlay = useOverlay()
    const modal = overlay.create(LazyModal)
    const confirmModal = overlay.create(LazyConfirmationModal)
    const infoSlideover = overlay.create(LazyInfoSlideover)
    const toast = useToast()
    const { formatDate } = useAppFormatter()
    const { addLog } = useAudit()
    const { addActivity } = useActivity()

    // ── State ──────────────────────────────────────────────
    const users = useState<User[]>('users', () => [])
    const search = ref('')
    const statusFilter = ref<'active' | 'inactive' | 'all'>('active')
    const roleFilter = ref<'admin' | 'user' | 'all'>('all')
    const formData = ref<Record<string, any>>(getDefaultUserFormData())
    const isLoading = ref(true)
    const rowSelection = useState<Record<string, boolean>>('usersRowSelection', () => ({}))

    // ── Computed ───────────────────────────────────────────
    const filteredUsers = computed(() => {
        let result = users.value
        
        // Filter by Status
        if (statusFilter.value !== 'all') {
            result = result.filter(user => user.status === statusFilter.value)
        }

        // Filter by Role
        if (roleFilter.value !== 'all') {
            result = result.filter(user => user.role.toLowerCase() === roleFilter.value)
        }

        const q = search.value.toLowerCase()
        if (q) {
            result = result.filter(user =>
                user.firstName.toLowerCase().includes(q) ||
                user.lastName.toLowerCase().includes(q) ||
                user.email.toLowerCase().includes(q) ||
                user.role.toLowerCase().includes(q)
            )
        }

        return result
    })

    const selectedIds = computed(() => {
        return Object.keys(rowSelection.value)
            .filter(key => rowSelection.value[key])
            .map(key => filteredUsers.value[Number(key)]?.id)
            .filter(Boolean) as string[]
    })

    // ── Methods ────────────────────────────────────────────
    function persist() {
        saveToStorage(USERS_STORAGE_KEY, users.value)
    }

    // ── Create / Edit ──────────────────────────────────────
    function openCreate() {
        formData.value = getDefaultUserFormData()
        modal.open({
            title: 'Create User',
            description: 'Add a new member to your workspace.',
            submitLabel: 'Create User',
            onSubmit: handleSave,
            content: () => h('div', { class: 'grid grid-cols-1 gap-4' },
                USER_FORM_CONFIG.map(field => h(LazyDynamicField, {
                    ...field,
                    modelValue: formData.value[field.key],
                    'onUpdate:modelValue': (val: any) => formData.value[field.key] = val
                }))
            )
        })
    }

    function openEdit(user: User) {
        formData.value = { ...user }
        modal.open({
            title: 'Edit User',
            description: 'Update user information and access levels.',
            submitLabel: 'Save Changes',
            onSubmit: handleSave,
            content: () => h('div', { class: 'grid grid-cols-1 gap-4' },
                USER_FORM_CONFIG.map(field => h(LazyDynamicField, {
                    ...field,
                    modelValue: formData.value[field.key],
                    'onUpdate:modelValue': (val: any) => formData.value[field.key] = val
                }))
            )
        })
    }

    async function handleSave() {
        const isEdit = !!formData.value.id
        const user: User = isEdit
            ? { ...formData.value as User, updatedAt: new Date().toISOString(), updatedBy: 'Admin' }
            : {
                ...formData.value as User,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                createdBy: 'Admin',
                status: formData.value.status || 'active'
            }

        if (isEdit) {
            const index = users.value.findIndex(u => u.id === user.id)
            if (index !== -1) {
                users.value[index] = user
                addLog('UPDATE', 'Users', `${user.firstName} ${user.lastName}`, `User information updated.`, { 
                    email: user.email,
                    role: user.role,
                    status: user.status
                })
            }
        } else {
            users.value.unshift(user)
            addLog('CREATE', 'Users', `${user.firstName} ${user.lastName}`, `New user created with email ${user.email}.`, {
                email: user.email,
                role: user.role,
                status: user.status
            })
            addActivity('success', 'New User Joined', `${user.firstName} ${user.lastName} has been added.`, 'Admin')
        }

        persist()
        toast.add({
            title: isEdit ? 'User updated successfully' : 'User created successfully',
            color: 'success'
        })
    }

    // ── Status & Lifecycle ─────────────────────────────────
    function getRowActions(user: User) {
        const isActive = user.status === 'active'

        return [
            [
                {
                    label: 'View Details',
                    icon: 'i-lucide-eye',
                    onSelect: () => openUserDetails(user),
                },
                {
                    label: 'Edit User',
                    icon: 'i-lucide-edit',
                    onSelect: () => openEdit(user),
                },
            ],
            [
                {
                    label: isActive ? 'Deactivate' : 'Activate',
                    icon: isActive ? 'i-lucide-user-x' : 'i-lucide-user-check',
                    color: isActive ? 'warning' as const : 'success' as const,
                    onSelect: () => confirmStatusToggle(user),
                },
            ],
        ]
    }

    function confirmStatusToggle(user: User) {
        const isActive = user.status === 'active'
        confirmModal.open({
            title: isActive ? 'Deactivate User' : 'Activate User',
            description: `Are you sure you want to ${isActive ? 'deactivate' : 'activate'} ${user.firstName} ${user.lastName}?`,
            confirmLabel: isActive ? 'Deactivate' : 'Activate',
            confirmColor: isActive ? 'warning' : 'success',
            onConfirm: () => toggleUserStatus(user),
        })
    }

    function toggleUserStatus(user: User) {
        const newStatus = user.status === 'active' ? 'inactive' : 'active'
        const index = users.value.findIndex(u => u.id === user.id)
        if (index !== -1) {
            users.value[index] = { ...user, status: newStatus }
            persist()
            addLog('UPDATE', 'Users', `${user.firstName} ${user.lastName}`, `User status changed to ${newStatus}.`, {
                oldStatus: user.status,
                newStatus: newStatus
            })
            addActivity(newStatus === 'active' ? 'success' : 'warning',
                `User ${newStatus === 'active' ? 'Activated' : 'Deactivated'}`,
                `${user.firstName} ${user.lastName} has been ${newStatus}.`, 'Admin')
            toast.add({ title: `User ${newStatus}.`, color: newStatus === 'active' ? 'success' : 'warning' })
        }
    }

    function confirmPermanentDelete(user: User) {
        confirmModal.open({
            title: 'Permanent Delete',
            description: `Are you sure you want to PERMANENTLY delete ${user.firstName} ${user.lastName}? This action cannot be undone.`,
            confirmLabel: 'Delete Permanently',
            confirmColor: 'error',
            onConfirm: () => handlePermanentDelete(user.id),
        })
    }

    function handlePermanentDelete(id: string) {
        const user = users.value.find(u => u.id === id)
        if (!user) return

        // Generate CSV copy
        const headers = Object.keys(user).join(',')
        const values = Object.values(user).map(v => typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : v).join(',')
        const csvContent = headers + '\n' + values

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.setAttribute('href', url)
        link.setAttribute('download', `deleted_user_${user.firstName}_${user.lastName}_${new Date().toISOString().split('T')[0]}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)

        users.value = users.value.filter(u => u.id !== id)
        persist()
        addLog('DELETE', 'Users', `${user.firstName} ${user.lastName}`, `User ${user.email} was permanently deleted.`, {
            email: user.email,
            role: user.role
        })
        addActivity('error', 'User Purged', `${user.firstName} ${user.lastName} was permanently removed.`, 'Admin')
        toast.add({ title: 'User permanently deleted.', color: 'error' })
    }

    // ── Bulk Actions ───────────────────────────────────────
    function confirmBulkStatusChange(ids: string[], newStatus: 'active' | 'inactive') {
        const isActivating = newStatus === 'active'
        confirmModal.open({
            title: isActivating ? 'Bulk Activate' : 'Bulk Deactivate',
            description: `${isActivating ? 'Activate' : 'Deactivate'} ${ids.length} selected users?`,
            confirmLabel: isActivating ? 'Activate' : 'Deactivate',
            confirmColor: isActivating ? 'success' : 'warning',
            onConfirm: () => {
                ids.forEach(id => {
                    const index = users.value.findIndex(u => u.id === id)
                    if (index !== -1) {
                        const user = users.value[index]
                        if (user && user.status !== newStatus) {
                            users.value[index] = { ...user, status: newStatus }
                        }
                    }
                })
                persist()
                toast.add({ 
                    title: `${ids.length} users ${isActivating ? 'activated' : 'deactivated'}.`, 
                    color: isActivating ? 'success' : 'warning' 
                })
                rowSelection.value = {}
            }
        })
    }

    function confirmBulkPermanentDelete(ids: string[]) {
        confirmModal.open({
            title: 'Bulk Permanent Delete',
            description: `Are you sure you want to PERMANENTLY delete ${ids.length} selected users? This action cannot be undone.`,
            confirmLabel: 'Delete Permanently',
            confirmColor: 'error',
            onConfirm: () => {
                const deletedUsers = users.value.filter(u => ids.includes(u.id))
                
                if (deletedUsers.length > 0) {
                    // Generate CSV copy for bulk deletion
                    const headers = Object.keys(deletedUsers[0] || {}).join(',')
                    const values = deletedUsers.map(user => 
                        Object.values(user).map(v => typeof v === 'string' ? `"${v.replace(/"/g, '""')}"` : v).join(',')
                    ).join('\n')
                    const csvContent = headers + '\n' + values

                    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
                    const url = URL.createObjectURL(blob)
                    const link = document.createElement('a')
                    link.setAttribute('href', url)
                    link.setAttribute('download', `bulk_deleted_users_${new Date().toISOString().split('T')[0]}.csv`)
                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                    URL.revokeObjectURL(url)
                    
                    users.value = users.value.filter(u => !ids.includes(u.id))
                    persist()
                    
                    addLog('DELETE', 'Users', 'Bulk Delete', `${ids.length} users were permanently deleted.`)
                    addActivity('error', 'Users Purged', `${ids.length} users were permanently removed.`, 'Admin')
                    toast.add({ title: `${ids.length} users permanently deleted.`, color: 'error' })
                }
                
                rowSelection.value = {}
            }
        })
    }

    // ── Details ───────────────────────────────────────────
    function openUserDetails(user: User) {
        infoSlideover.open({
            title: 'User Details',
            description: `Viewing profile of ${user.firstName} ${user.lastName}`,
            content: () => h('div', { class: 'space-y-6' }, [
                h(LazyUserProfileHeader, {
                    name: `${user.firstName} ${user.lastName}`,
                    title: user.email,
                    status: user.role,
                    statusColor: 'primary',
                    avatar: `https://i.pravatar.cc/150?u=${user.id}`
                }),
                h(LazyDetailsList, {
                    title: 'Account Information',
                    items: [
                        { label: 'Status', value: user.status, color: user.status === 'active' ? 'success' : 'warning' },
                        { label: 'Joined', value: formatDate(user.createdAt || '') },
                        { label: 'Created By', value: user.createdBy || 'System' },
                        ...(user.updatedAt ? [{ label: 'Last Updated', value: formatDate(user.updatedAt) }] : [])
                    ]
                })
            ])
        })
    }


    // ── Lifecycle ──────────────────────────────────────────
    onMounted(() => {
        if (users.value.length === 0) {
            users.value = loadFromStorage<User[]>(USERS_STORAGE_KEY, [])
        }
        isLoading.value = false
    })

    return {
        // State
        users,
        search,
        statusFilter,
        roleFilter,
        filteredUsers,
        formData,
        isLoading,
        rowSelection,
        selectedIds,

        // Config
        columns: USER_TABLE_COLUMNS,
        formConfig: USER_FORM_CONFIG,

        // Actions
        openCreate,
        getRowActions,
        confirmBulkStatusChange,
        confirmBulkPermanentDelete,
        confirmPermanentDelete,
        confirmStatusToggle,
        toggleUserStatus,
        persist,
    }
}
