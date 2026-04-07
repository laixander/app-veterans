export type ActivityType = 'info' | 'success' | 'warning' | 'error'

export interface Activity {
    id: string
    timestamp: string
    type: ActivityType
    title: string
    description: string
    actor: string // The person who triggered the activity (e.g., "John Doe")
    target?: string // The entity affected (e.g., "New Sales Project")
    metadata?: Record<string, any>
}
