import { h, ref } from 'vue'
import { LazyModal, LazyConfirmationModal, LazyDynamicField, LazyInfoSlideover, LazyDetailsList } from '#components'
import type { Organization } from '~/types/organization'
import { ORGANIZATIONS_STORAGE_KEY, ORGANIZATION_FORM_CONFIG, ORGANIZATION_TABLE_COLUMNS, getDefaultOrganizationFormData } from '~/constants/organizations'

const table = ref<any>(null)

export function useOrganizations() {
    // ── Composables ────────────────────────────────────────
    const overlay = useOverlay()
    const modal = overlay.create(LazyModal)
    const confirmModal = overlay.create(LazyConfirmationModal)
    const infoSlideover = overlay.create(LazyInfoSlideover)
    const toast = useToast()
    const { addLog } = useAudit()
    const { addActivity } = useActivity()

    // ── State ──────────────────────────────────────────────
    const organizations = useState<Organization[]>('organizations', () => [])
    const statusFilter = useState<'Active' | 'Inactive' | 'all'>('orgStatusFilter', () => 'Active')
    const rowSelection = useState<Record<string, boolean>>('orgRowSelection', () => ({}))
    const globalFilter = useState<string>('orgGlobalFilter', () => '')
    const formData = ref<Record<string, any>>(getDefaultOrganizationFormData())
    const isLoading = ref(true)

    // ── Computed ───────────────────────────────────────────
    const filteredOrganizations = computed(() => {
        let result = organizations.value
        if (statusFilter.value !== 'all') {
            result = result.filter(org => org.status === statusFilter.value)
        }

        const q = globalFilter.value.toLowerCase()
        if (q) {
            result = result.filter(org =>
                org.name.toLowerCase().includes(q) ||
                (org.code || '').toLowerCase().includes(q)
            )
        }

        return result
    })

    const selectedIds = computed(() => {
        return Object.keys(rowSelection.value)
            .filter(key => rowSelection.value[key])
            .map(key => filteredOrganizations.value[Number(key)]?.id)
            .filter(Boolean) as string[]
    })

    const selectedOrganizations = computed(() => {
        return filteredOrganizations.value.filter(o => selectedIds.value.includes(o.id))
    })

    const selectedActiveIds = computed(() => selectedOrganizations.value.filter(o => o.status === 'Active').map(o => o.id))
    const selectedInactiveIds = computed(() => selectedOrganizations.value.filter(o => o.status === 'Inactive').map(o => o.id))

    // ── Methods ────────────────────────────────────────────
    function persist() {
        saveToStorage(ORGANIZATIONS_STORAGE_KEY, organizations.value)
    }

    // ── Form Config Helper ─────────────────────────────────
    const getDynamicFormConfig = () => {
        return ORGANIZATION_FORM_CONFIG.map(field => {
            if (field.key === 'parentOrganization') {
                const currentId = formData.value.id
                const validParents = organizations.value
                    .filter(o => o.id !== currentId)
                    .map(o => o.name)
                return {
                    ...field,
                    items: ['None (Top Level)', ...validParents]
                }
            }
            return field
        })
    }

    // ── CRUD Actions ───────────────────────────────────────
    function openCreate() {
        formData.value = getDefaultOrganizationFormData()
        if (!formData.value.parentOrganization) formData.value.parentOrganization = 'None (Top Level)'
        modal.open({
            title: 'Create Organization',
            description: 'Define a new organizational unit.',
            submitLabel: 'Create',
            onSubmit: handleSave,
            content: () => h('div', { class: 'grid grid-cols-1 gap-4' },
                getDynamicFormConfig().map(field => h(LazyDynamicField, {
                    ...field,
                    modelValue: formData.value[field.key],
                    'onUpdate:modelValue': (val: any) => formData.value[field.key] = val
                }))
            )
        })
    }

    function openEdit(org: Organization) {
        formData.value = { ...org }
        if (!formData.value.parentOrganization) formData.value.parentOrganization = 'None (Top Level)'
        modal.open({
            title: 'Edit Organization',
            description: 'Update organizational unit details.',
            submitLabel: 'Save Changes',
            onSubmit: handleSave,
            content: () => h('div', { class: 'grid grid-cols-1 gap-4' },
                getDynamicFormConfig().map(field => h(LazyDynamicField, {
                    ...field,
                    modelValue: formData.value[field.key],
                    'onUpdate:modelValue': (val: any) => formData.value[field.key] = val
                }))
            )
        })
    }

    async function handleSave() {
        const payload = { ...formData.value }
        if (payload.parentOrganization === 'None (Top Level)') {
            payload.parentOrganization = ''
        }
        
        const isEdit = !!payload.id
        const org: Organization = isEdit
            ? { ...payload as Organization, updatedAt: new Date().toISOString(), updatedBy: 'Admin' }
            : {
                ...payload as Organization,
                id: crypto.randomUUID(),
                createdAt: new Date().toISOString(),
                createdBy: 'Admin',
                status: payload.status || 'Active'
            }

        if (isEdit) {
            const index = organizations.value.findIndex(o => o.id === org.id)
            if (index !== -1) {
                organizations.value[index] = org
                addLog('UPDATE', 'Organizations', org.name, `Organization information updated.`, { 
                    type: org.type,
                    status: org.status
                })
            }
        } else {
            organizations.value.unshift(org)
            addLog('CREATE', 'Organizations', org.name, `New organization unit created.`, {
                type: org.type,
                status: org.status
            })
            addActivity('success', 'New Organization Created', `${org.name} has been added to structure.`, 'Admin')
        }

        persist()
        toast.add({
            title: isEdit ? 'Organization updated successfully' : 'Organization created successfully',
            color: 'success'
        })
    }

    function openDetails(org: Organization) {
        infoSlideover.open({
            title: 'Organization Details',
            description: `Viewing details for ${org.name}`,
            content: () => h('div', { class: 'space-y-6' }, [
                h(LazyDetailsList, {
                    title: 'Strategic Information',
                    items: [
                        { label: 'Code', value: org.code || 'N/A' },
                        { label: 'Parent', value: org.parentOrganization || 'None (Top Level)' },
                        { label: 'Unit Type', value: org.type },
                        { label: 'Status', value: org.status, color: org.status === 'Active' ? 'success' : 'warning' },
                        { label: 'Description', value: org.description || 'No description provided.' }
                    ]
                }),
                h(LazyDetailsList, {
                    title: 'System Audit',
                    items: [
                        { label: 'Created', value: org.createdAt },
                        { label: 'Created By', value: org.createdBy || 'System' },
                        ...(org.updatedAt ? [{ label: 'Last Updated', value: org.updatedAt }] : [])
                    ]
                })
            ])
        })
    }

    function confirmStatusToggle(org: Organization) {
        const isActive = org.status === 'Active'
        confirmModal.open({
            title: isActive ? 'Deactivate Organization' : 'Activate Organization',
            description: `Are you sure you want to ${isActive ? 'deactivate' : 'activate'} ${org.name}? This will change its operational status.`,
            confirmLabel: isActive ? 'Deactivate' : 'Activate',
            confirmColor: isActive ? 'warning' : 'success',
            onConfirm: () => toggleStatus(org),
        })
    }

    function toggleStatus(org: Organization) {
        const newStatus = org.status === 'Active' ? 'Inactive' : 'Active'
        const index = organizations.value.findIndex(o => o.id === org.id)
        if (index !== -1) {
            organizations.value[index] = { ...org, status: newStatus, updatedAt: new Date().toISOString(), updatedBy: 'Admin' }
            persist()
            addLog('UPDATE', 'Organizations', org.name, `Organization status changed to ${newStatus}.`, {
                oldStatus: org.status,
                newStatus: newStatus
            })
            addActivity(newStatus === 'Active' ? 'success' : 'warning', 
                `Organization ${newStatus === 'Active' ? 'Activated' : 'Deactivated'}`, 
                `${org.name} has been ${newStatus.toLowerCase()}.`, 'Admin')
            toast.add({ title: `Organization ${newStatus.toLowerCase()}.`, color: newStatus === 'Active' ? 'success' : 'warning' })
        }
    }

    function confirmBulkStatusChange(ids: string[], newStatus: 'Active' | 'Inactive') {
        const isActivating = newStatus === 'Active'
        confirmModal.open({
            title: isActivating ? 'Bulk Activate' : 'Bulk Deactivate',
            description: `${isActivating ? 'Activate' : 'Deactivate'} ${ids.length} selected organizations?`,
            confirmLabel: isActivating ? 'Activate' : 'Deactivate',
            confirmColor: isActivating ? 'success' : 'warning',
            onConfirm: () => {
                ids.forEach(id => {
                    const index = organizations.value.findIndex(o => o.id === id)
                    if (index !== -1) {
                        const org = organizations.value[index]
                        if (org && org.status !== newStatus) {
                            organizations.value[index] = { ...org, status: newStatus, updatedAt: new Date().toISOString(), updatedBy: 'Admin' }
                        }
                    }
                })
                persist()
                toast.add({ 
                    title: `${ids.length} organizations ${isActivating ? 'activated' : 'deactivated'}.`, 
                    color: isActivating ? 'success' : 'warning' 
                })
                rowSelection.value = {}
            }
        })
    }

    function getRowActions(org: Organization) {
        const isActive = org.status === 'Active'
        return [
            [
                {
                    label: 'View Details',
                    icon: 'i-lucide-eye',
                    onSelect: () => openDetails(org),
                },
                {
                    label: 'Edit',
                    icon: 'i-lucide-edit',
                    onSelect: () => openEdit(org),
                },
            ],
            [
                {
                    label: isActive ? 'Deactivate' : 'Activate',
                    icon: isActive ? 'i-lucide-user-x' : 'i-lucide-user-check',
                    color: isActive ? 'warning' as const : 'success' as const,
                    onSelect: () => confirmStatusToggle(org),
                },
            ],
        ]
    }

    // ── Lifecycle ──────────────────────────────────────────
    onMounted(() => {
        const saved = loadFromStorage<Organization[]>(ORGANIZATIONS_STORAGE_KEY, [])
        if (saved && saved.length > 0) {
            organizations.value = saved
        }
        isLoading.value = false
    })

    return {
        organizations: filteredOrganizations,
        rawOrganizations: organizations,
        persist,
        statusFilter,
        globalFilter,
        rowSelection,
        selectedIds,
        selectedActiveIds,
        selectedInactiveIds,
        isLoading,
        columns: ORGANIZATION_TABLE_COLUMNS,
        openCreate,
        openEdit,
        openDetails,
        confirmBulkStatusChange,
        getRowActions,
        table
    }
}
