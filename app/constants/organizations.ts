export const ORGANIZATIONS_STORAGE_KEY = 'app_organizations'

export const ORGANIZATION_TYPES = [
    'Department',
    'Division',
    'Team',
    'Unit',
    'Branch',
    'Office',
    'Subsidiary',
    'Regional Center'
]

export const ORGANIZATION_FORM_CONFIG = [
    { key: 'name', label: 'Name', type: 'text' },
    { key: 'code', label: 'Code', type: 'text' },
    { key: 'parentOrganization', label: 'Parent Organization', type: 'select', items: [] }, // Will be populated dynamically
    { key: 'type', label: 'Type', type: 'select', items: ORGANIZATION_TYPES },
    { key: 'status', label: 'Status', type: 'select', items: ['Active', 'Inactive'] },
    { key: 'description', label: 'Description', type: 'textarea' },
]

export const ORGANIZATION_TABLE_COLUMNS = [
    { id: 'select', enableHiding: false },
    { accessorKey: 'name', header: 'Name', enableSorting: true },
    { accessorKey: 'code', header: 'Code', enableSorting: true },
    { accessorKey: 'parentOrganization', header: 'Parent', enableSorting: true },
    { accessorKey: 'type', header: 'Type', enableSorting: true },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'description', header: 'Description' },
    { accessorKey: 'createdAt', header: 'Created', enableSorting: true },
    { accessorKey: 'updatedAt', header: 'Updated' },
    { accessorKey: 'createdBy', header: 'Created By' },
    { accessorKey: 'updatedBy', header: 'Updated By' },
    { id: 'actions', header: '', meta: { class: { td: 'text-right' } } },
]

export function getDefaultOrganizationFormData() {
    return {
        name: '',
        code: '',
        parentOrganization: '',
        type: 'Department',
        status: 'Active' as const,
        description: '',
    }
}
