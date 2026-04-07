import type { BaseEntity } from './base'

export interface Organization extends BaseEntity {
    name: string
    code?: string
    parentOrganization?: string
    type: string
    status: 'Active' | 'Inactive'
    description?: string
}
