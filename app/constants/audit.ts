export const AUDIT_LOGS_STORAGE_KEY = 'app_audit_logs'
export const AUDIT_ARCHIVE_STORAGE_KEY = 'app_audit_archive'

export const AUDIT_TABLE_COLUMNS = [
    { id: 'select', enableHiding: false },
    { accessorKey: 'timestamp', header: 'Timestamp', enableSorting: true },
    { accessorKey: 'action', header: 'Action', enableSorting: true },
    { accessorKey: 'module', header: 'Module', enableSorting: true },
    { accessorKey: 'target', header: 'Target', enableSorting: true },
    { accessorKey: 'user', header: 'Performed By', enableSorting: true },
    { accessorKey: 'details', header: 'Details' },
    { id: 'actions', header: '', meta: { class: { td: 'text-right' } } },
]
