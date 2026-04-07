export type AuditAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'RESTORE' | 'BULK_DELETE' | 'LOGIN' | 'LOGOUT'

export interface AuditLog {
    id: string
    timestamp: string
    action: AuditAction
    module: string
    target: string // e.g., "User: John Doe"
    user: string   // Actor (who performed the action)
    details: string
    metadata?: Record<string, any>
}
