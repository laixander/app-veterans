import type { BaseEntity } from './base'

export interface User extends BaseEntity {
    firstName: string
    lastName: string
    email: string
    role: string
    status: 'active' | 'inactive'
}