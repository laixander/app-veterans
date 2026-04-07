import type { Organization } from '~/types/organization'

export function generateDemoOrganizations(): Organization[] {
    const defaultDate = new Date().toISOString()
    const defaultAdmin = 'System'

    return [
        {
            id: crypto.randomUUID(),
            name: 'Corporate Headquarters',
            code: 'CHQ',
            parentOrganization: '',
            type: 'Office',
            status: 'Active',
            description: 'Main corporate office for global operations.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Information Technology',
            code: 'IT',
            parentOrganization: 'Corporate Headquarters',
            type: 'Department',
            status: 'Active',
            description: 'Handles all IT and technical infrastructure.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Human Resources',
            code: 'HR',
            parentOrganization: 'Corporate Headquarters',
            type: 'Department',
            status: 'Active',
            description: 'Personnel and recruitment management.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Finance & Accounting',
            code: 'FIN',
            parentOrganization: 'Corporate Headquarters',
            type: 'Department',
            status: 'Active',
            description: 'Financial planning, accounting, and payroll.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'North America Branch',
            code: 'NA-BRANCH',
            parentOrganization: 'Corporate Headquarters',
            type: 'Branch',
            status: 'Active',
            description: 'Operations covering the North American market.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'EMEA Regional Center',
            code: 'EMEA',
            parentOrganization: 'Corporate Headquarters',
            type: 'Regional Center',
            status: 'Active',
            description: 'Europe, Middle East, and Africa operations.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Marketing Team',
            code: 'MKTG',
            parentOrganization: 'North America Branch',
            type: 'Team',
            status: 'Active',
            description: 'Regional marketing and outreach initiatives.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Customer Support',
            code: 'CS',
            parentOrganization: 'North America Branch',
            type: 'Unit',
            status: 'Inactive',
            description: 'Frontline customer support and relations.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Product Development',
            code: 'R&D',
            parentOrganization: 'EMEA Regional Center',
            type: 'Division',
            status: 'Active',
            description: 'Research and new product development.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        },
        {
            id: crypto.randomUUID(),
            name: 'Logistics Subsidiary',
            code: 'LOGIS',
            parentOrganization: 'EMEA Regional Center',
            type: 'Subsidiary',
            status: 'Active',
            description: 'Independent logistics handling.',
            createdAt: defaultDate,
            createdBy: defaultAdmin
        }
    ]
}
