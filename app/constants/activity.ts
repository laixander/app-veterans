export const ACTIVITY_STORAGE_KEY = 'app_activity_logs'
export const ACTIVITY_ARCHIVE_STORAGE_KEY = 'app_activity_archive'

export const ACTIVITY_TABLE_COLUMNS = [
    { id: 'select', enableHiding: false },
    { accessorKey: 'timestamp', header: 'Timestamp', enableSorting: true },
    { accessorKey: 'type', header: 'Type', enableSorting: true },
    { accessorKey: 'title', header: 'Activity', enableSorting: true },
    { accessorKey: 'description', header: 'Description' },
    { accessorKey: 'actor', header: 'Actor', enableSorting: true },
    { id: 'actions', header: '', meta: { class: { td: 'text-right' } } },
]
