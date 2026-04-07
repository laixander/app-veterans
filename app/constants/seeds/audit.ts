import type { AuditLog } from '~/types/audit'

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

export function generateDemoAuditLogs(): AuditLog[] {
    const now = new Date()
    return [
        {
            id: 'audit-1',
            timestamp: subMinutes(now, 5).toISOString(),
            action: 'UPDATE',
            module: 'Users',
            target: 'John Doe',
            user: 'Admin',
            details: 'Role updated from User to Admin',
            metadata: { oldRole: 'User', newRole: 'Admin' }
        },
        {
            id: 'audit-2',
            timestamp: subMinutes(now, 45).toISOString(),
            action: 'CREATE',
            module: 'Users',
            target: 'Jane Smith',
            user: 'Admin',
            details: 'New user created with email jane.smith@example.com',
            metadata: { email: 'jane.smith@example.com' }
        },
        {
            id: 'audit-3',
            timestamp: subDays(now, 1).toISOString(),
            action: 'DELETE',
            module: 'Users',
            target: 'Robert Brown',
            user: 'System',
            details: 'User robert.b@example.com deleted due to inactivity'
        },
        {
            id: 'audit-4',
            timestamp: subDays(now, 2).toISOString(),
            action: 'LOGIN',
            module: 'Auth',
            target: 'Admin',
            user: 'Admin',
            details: 'Admin login successful from IP 192.168.1.1'
        },
        {
            id: 'audit-5',
            timestamp: subDays(now, 3).toISOString(),
            action: 'BULK_DELETE',
            module: 'Users',
            target: 'Multiple (12 items)',
            user: 'Admin',
            details: 'Bulk deletion of 12 inactive test accounts'
        }
    ]
}

export function generateArchivedAuditLogs(): AuditLog[] {
    const now = new Date()
    return [
        {
            id: 'audit-archived-1',
            timestamp: subDays(now, 30).toISOString(),
            action: 'UPDATE',
            module: 'Users',
            target: 'System Config',
            user: 'Root',
            details: 'Global rate limiting parameters updated',
            metadata: { oldLimit: 100, newLimit: 500 }
        },
        {
            id: 'audit-archived-2',
            timestamp: subDays(now, 45).toISOString(),
            action: 'DELETE',
            module: 'Users',
            target: 'Test User 99',
            user: 'Admin',
            details: 'Cleanup of legacy integration test user'
        }
    ]
}
