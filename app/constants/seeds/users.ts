import type { User } from '~/types/user'

export function generateDemoUsers(): User[] {
    return [
        { 
            id: crypto.randomUUID(), 
            firstName: 'Alice', 
            lastName: 'Johnson', 
            email: 'alice.johnson@example.com', 
            role: 'Admin', 
            status: 'active', 
            createdAt: new Date('2025-01-15T08:30:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Bob', 
            lastName: 'Smith', 
            email: 'bob.smith@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2025-02-20T10:15:00').toISOString(), 
            createdBy: 'Admin',
            updatedAt: new Date('2025-03-05T14:20:00').toISOString(),
            updatedBy: 'Alice'
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Charlie', 
            lastName: 'Brown', 
            email: 'charlie.brown@example.com', 
            role: 'User', 
            status: 'inactive', 
            createdAt: new Date('2025-03-10T11:45:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Diana', 
            lastName: 'Prince', 
            email: 'diana.prince@example.com', 
            role: 'Admin', 
            status: 'active', 
            createdAt: new Date('2025-04-05T09:00:00').toISOString(), 
            createdBy: 'Alice',
            updatedAt: new Date('2025-04-06T16:30:00').toISOString(),
            updatedBy: 'Bob'
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Ethan', 
            lastName: 'Hunt', 
            email: 'ethan.hunt@example.com', 
            role: 'Guest', 
            status: 'active', 
            createdAt: new Date('2025-05-12T13:10:00').toISOString(), 
            createdBy: 'Diana' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Fiona', 
            lastName: 'Gallagher', 
            email: 'fiona.gallagher@example.com', 
            role: 'User', 
            status: 'inactive', 
            createdAt: new Date('2025-06-18T10:00:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'George', 
            lastName: 'Miller', 
            email: 'george.miller@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2025-07-22T08:20:00').toISOString(), 
            createdBy: 'Alice' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Hannah', 
            lastName: 'Lee', 
            email: 'hannah.lee@example.com', 
            role: 'Admin', 
            status: 'active', 
            createdAt: new Date('2025-08-30T14:50:00').toISOString(), 
            createdBy: 'System',
            updatedAt: new Date('2025-09-01T09:15:00').toISOString(),
            updatedBy: 'Diana'
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Ivan', 
            lastName: 'Petrov', 
            email: 'ivan.petrov@example.com', 
            role: 'Guest', 
            status: 'inactive', 
            createdAt: new Date('2025-09-14T11:22:00').toISOString(), 
            createdBy: 'Hannah' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Julia', 
            lastName: 'Chen', 
            email: 'julia.chen@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2025-10-01T15:30:00').toISOString(), 
            createdBy: 'Alice' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Kevin', 
            lastName: 'Nguyen', 
            email: 'kevin.nguyen@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2025-10-20T10:45:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Laura', 
            lastName: 'Martinez', 
            email: 'laura.martinez@example.com', 
            role: 'Admin', 
            status: 'inactive', 
            createdAt: new Date('2025-11-03T09:10:00').toISOString(), 
            createdBy: 'Alice',
            updatedAt: new Date('2025-11-10T14:40:00').toISOString(),
            updatedBy: 'Kevin'
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Marcus', 
            lastName: 'Wright', 
            email: 'marcus.wright@example.com', 
            role: 'Guest', 
            status: 'active', 
            createdAt: new Date('2025-11-18T16:20:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Nina', 
            lastName: 'Patel', 
            email: 'nina.patel@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2025-12-05T12:00:00').toISOString(), 
            createdBy: 'Alice' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Oscar', 
            lastName: 'Fernandez', 
            email: 'oscar.fernandez@example.com', 
            role: 'User', 
            status: 'inactive', 
            createdAt: new Date('2025-12-22T14:15:00').toISOString(), 
            createdBy: 'Bob' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Priya', 
            lastName: 'Sharma', 
            email: 'priya.sharma@example.com', 
            role: 'Admin', 
            status: 'active', 
            createdAt: new Date('2026-01-08T09:45:00').toISOString(), 
            createdBy: 'System',
            updatedAt: new Date('2026-01-10T11:20:00').toISOString(),
            updatedBy: 'Alice'
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Quinn', 
            lastName: 'O\'Brien', 
            email: 'quinn.obrien@example.com', 
            role: 'Guest', 
            status: 'active', 
            createdAt: new Date('2026-01-25T13:30:00').toISOString(), 
            createdBy: 'Priya' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Rafael', 
            lastName: 'Costa', 
            email: 'rafael.costa@example.com', 
            role: 'User', 
            status: 'inactive', 
            createdAt: new Date('2026-02-14T10:10:00').toISOString(), 
            createdBy: 'System' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Sofia', 
            lastName: 'Kim', 
            email: 'sofia.kim@example.com', 
            role: 'User', 
            status: 'active', 
            createdAt: new Date('2026-03-01T15:20:00').toISOString(), 
            createdBy: 'Alice' 
        },
        { 
            id: crypto.randomUUID(), 
            firstName: 'Thomas', 
            lastName: 'Andersen', 
            email: 'thomas.andersen@example.com', 
            role: 'Admin', 
            status: 'active', 
            createdAt: new Date('2026-03-20T09:00:00').toISOString(), 
            createdBy: 'System',
            updatedAt: new Date('2026-03-22T14:10:00').toISOString(),
            updatedBy: 'Sofia'
        },
    ]
}
