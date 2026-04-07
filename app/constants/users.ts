export const USERS_STORAGE_KEY = 'app_users'

export const USER_FORM_CONFIG = [
    { key: 'firstName', label: 'First Name', type: 'text' },
    { key: 'lastName', label: 'Last Name', type: 'text' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'role', label: 'Role', type: 'select', items: ['Admin', 'User', 'Guest'] },
    { key: 'status', label: 'Account Status', type: 'select', items: ['active', 'inactive'] },
]

export const USER_TABLE_COLUMNS = [
    { id: 'select', enableHiding: false },
    { accessorKey: 'firstName', header: 'First Name', enableSorting: true },
    { accessorKey: 'lastName', header: 'Last Name', enableSorting: true },
    { accessorKey: 'email', header: 'Email', enableSorting: true },
    { accessorKey: 'role', header: 'Role', enableSorting: true },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'createdAt', header: 'Created', enableSorting: true },
    { accessorKey: 'updatedAt', header: 'Updated' },
    { accessorKey: 'createdBy', header: 'Created By' },
    { accessorKey: 'updatedBy', header: 'Updated By' },
    { id: 'actions', header: '', meta: { class: { td: 'text-right' } } },
]

export function getDefaultUserFormData() {
    return {
        firstName: '',
        lastName: '',
        email: '',
        role: 'User',
        status: 'active' as const,
    }
}