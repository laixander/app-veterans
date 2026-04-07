import type { Activity } from '~/types/activity'

function subDays(date: Date, days: number): Date {
    const result = new Date(date)
    result.setDate(result.getDate() - days)
    return result
}

function subMinutes(date: Date, minutes: number): Date {
    const result = new Date(date)
    result.setMinutes(result.getMinutes() - minutes)
    return result
}

export function generateDemoActivities(): Activity[] {
    const now = new Date()
    return [
        {
            id: 'act-1',
            type: 'success',
            title: 'New Member Joined',
            description: 'Alice Freeman has joined the workspace via invite link.',
            actor: 'Admin',
            timestamp: subMinutes(now, 10).toISOString()
        },
        {
            id: 'act-2',
            type: 'info',
            title: 'Profile Updated',
            description: 'Bob Wilson updated his professional bio and avatar.',
            actor: 'Bob Wilson',
            timestamp: subMinutes(now, 55).toISOString()
        },
        {
            id: 'act-3',
            type: 'warning',
            title: 'Security Alert',
            description: 'Unusual login attempt from a new location (London, UK).',
            actor: 'System',
            timestamp: subDays(now, 1).toISOString(),
            metadata: { ip: '85.25.10.1', location: 'London, UK' }
        },
        {
            id: 'act-4',
            type: 'error',
            title: 'Subscription Payment Failed',
            description: 'Retry will attempt in 24 hours. Check billing settings.',
            actor: 'System',
            timestamp: subDays(now, 2).toISOString(),
            metadata: { errorCode: 'card_declined' }
        }
    ]
}

export function generateArchivedActivities(): Activity[] {
    const now = new Date()
    return [
        {
            id: 'act-archived-1',
            type: 'info',
            title: 'Old System Migration',
            description: 'Legacy user data migration completed successfully.',
            actor: 'Root',
            timestamp: subDays(now, 60).toISOString()
        },
        {
            id: 'act-archived-2',
            type: 'warning',
            title: 'Archived Alert',
            description: 'This is an old archived security alert for reference.',
            actor: 'Admin',
            timestamp: subDays(now, 120).toISOString()
        }
    ]
}
