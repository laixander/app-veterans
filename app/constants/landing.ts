export const LANDING_HERO = [
    {
        title: [
            { text: 'Welcome to ' },
            { text: 'Smart', class: 'text-lime-500' },
            { text: 'Juan!', class: 'text-yellow-400' }
        ] as any,
        description: 'Apply for business permits, pay real property taxes, and access all municipal services online through SmartJuan City\'s unified eGovernment portal.',
        tagline: 'One Stop Shop eGovernment Services',
        links: [
            {
                label: 'Create an Account',
                to: '/register',
                target: '_blank',
                trailingIcon: 'i-lucide-arrow-right',
                size: 'xl',
                class: 'py-4 px-8 min-w-full lg:min-w-64 justify-center'
            },
            {
                label: 'Login to Your Account',
                to: '/login',
                target: '_blank',
                trailingIcon: 'i-lucide-chevron-right',
                size: 'xl',
                color: 'neutral',
                variant: 'subtle',
                class: 'py-4 px-8 min-w-full lg:min-w-64 justify-center'
            }
        ] as any
    }
]

export const LANDING_FEATURES = [
    {
        title: 'Business Permit Application',
        code: 'BPA',
        theme: 'primary',
        description: 'Apply for new business permits, renew existing ones, and track your application status in real-time.',
        badges: [
            {
                label: 'New Application'
            },
            {
                label: 'Renewal'
            },
            {
                label: 'Amendment'
            }
        ],
        icon: '/img/icon-bussiness-permit.svg',
        to: '/'
    },
    {
        title: 'Real Property Tax',
        code: 'RPT',
        theme: 'emerald',
        description: 'Declare real properties, view tax assessments, make payments online, and download official receipts.',
        badges: [
            {
                label: 'Add Property'
            },
            {
                label: 'Tax Payment'
            },
            {
                label: 'Assessment'
            }
        ],
        icon: '/img/icon-property-tax.svg',
        to: '/'
    },
    {
        title: 'Other Permits & Clearances',
        code: 'BPLO',
        theme: 'purple',
        description: 'Apply for NBI clearance, barangay clearance, building permits, zoning clearance, and more.',
        badges: [
            {
                label: 'NBI Clearance'
            },
            {
                label: 'Brgy. Clearance'
            },
            {
                label: 'Zoning'
            },
            {
                label: 'Building'
            }
        ],
        icon: '/img/icon-permits-clearances.svg',
        to: '/'
    }
] as const;

export const LANDING_STEPS = [
    {
        title: 'Fill Out Form',
        description: 'Complete the online application form with your business or property details.',
        icon: 'i-lucide-file-text',
        theme: 'lime'
    },
    {
        title: 'Upload Requirements',
        description: 'Attach scanned copies of required documents like DTI, CTC, and clearances.',
        icon: 'i-lucide-upload',
        theme: 'blue'
    },
    {
        title: 'Pay Online',
        description: 'Settle fees via GCash, PayMaya, bank transfer, or over-the-counter.',
        icon: 'i-lucide-credit-card',
        theme: 'orange'
    },
    {
        title: 'Receive Permit',
        description: 'Get your e-Permit or tax declaration digitally, or pick up at City Hall.',
        icon: 'i-lucide-download',
        theme: 'purple'
    }
] as const;

export const LANDING_PROCESS = {
    headline: 'Simple Process',
    title: 'How It Works',
    description: 'Our platform is designed to streamline every step of the process, ensuring efficiency for staff and clarity for citizens.',
    steps: LANDING_STEPS
};

export const LANDING_CTA = {
    title: 'Ready to transform your patient experience?',
    description: 'Join Sulu Sanitarium in delivering world-class healthcare with our intelligent queue management solution.',
    links: [
        {
            label: 'Get Started',
            to: '/login',
            trailingIcon: 'i-lucide-arrow-right',
            color: 'neutral',
            class: 'py-4 px-8 min-w-full lg:min-w-56 justify-center'
        },
        {
            label: 'View Documentation',
            to: '/docs',
            icon: 'i-lucide-book-open',
            color: 'neutral',
            variant: 'outline',
            class: 'py-4 px-8 min-w-full lg:min-w-56 justify-center'
        }
    ] as any
};

