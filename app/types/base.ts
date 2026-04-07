export interface BaseEntity {
    id: string
    createdBy?: string
    createdAt: string
    updatedBy?: string
    updatedAt?: string
    deletedBy?: string
    deletedAt?: string
    isDeleted?: boolean
}
