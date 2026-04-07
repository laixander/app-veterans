<script setup lang="ts">
const appConfig = useAppConfig()
definePageMeta({
    layout: 'landing'
})

const cards = ref([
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
        to: '/docs/getting-started/integrations/icons'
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
        to: '/docs/getting-started/integrations/fonts'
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
        to: '/docs/getting-started/integrations/color-mode'
    }
] as const)

const steps = ref([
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
] as const)
</script>
<template>
    <div class="relative overflow-hidden">
        <!-- <LandingMeshBackground /> -->
        <UPageHero
            description="Apply for business permits, pay real property taxes, and access all municipal services online through SmartJuan City's unified eGovernment portal."
            :links="[{
                label: 'Create an Account',
                to: '/register',
                target: '_blank',
                trailingIcon: 'i-lucide-arrow-right',
                size: 'xl',
                class: 'py-4 px-8 min-w-full lg:min-w-64 justify-center'
            }, {
                label: 'Login to Your Account',
                to: '/login',
                target: '_blank',
                trailingIcon: 'i-lucide-chevron-right',
                size: 'xl',
                color: 'neutral',
                variant: 'subtle',
                class: 'py-4 px-8 min-w-full lg:min-w-64 justify-center'
            }]"
            :ui="{ root: 'relative z-0 before:absolute before:inset-0 before:bg-[url(img/hero-background.svg)] before:bg-no-repeat before:bg-bottom before:bg-contain before:opacity-30 dark:before:opacity-2 before:-z-10 h-[calc(100vh-64px)] border-b-6 border-primary', title: 'text-xl font-extrabold uppercase' }">
            <template #title>
                Welcome to <span class="text-lime-500">Smart</span><span class="text-yellow-400">Juan!</span>
                <div class="mt-4 sm:mt-0">
                    <div
                        class="px-4 lg:px-6 py-2 lg:py-3 origin-top-left lg:-rotate-2 bg-yellow-400 rounded-xl inline-flex justify-center items-center gap-2.5 text-base lg:text-xl text-black/90 font-bold capitalize tracking-tight">
                        One Stop Shop eGovernment Services
                    </div>
                </div>
            </template>
            <template #headline>
                <UBadge icon="i-lucide-box" variant="soft" size="lg" class="rounded-full px-4 py-2 font-mono">
                    {{ appConfig.version }}
                </UBadge>
            </template>
            <template #top>
                <LandingHeroBackground />
            </template>
        </UPageHero>

        <UPageSection class="-mt-72">
            <UPageGrid>
                <UPageCard v-for="(card, index) in cards" :key="index" v-bind="card"
                    :ui="{ leading: 'relative w-full' }" class="shadow-lg rounded-3xl hover:backdrop-blur-lg">
                    <template #leading>
                        <NuxtImg :src="card.icon" alt="Business Permit" sizes="8" />
                    </template>
                    <template #title>
                        <div class="text-lg font-bold">{{ card.title }}</div>
                        <UBadge :color="card.theme" variant="soft" class="rounded-full font-semibold tracking-wider">
                            {{ card.code }}
                        </UBadge>
                    </template>
                    <template #description>
                        {{ card.description }}
                        <!-- array of badge -->
                        <div class="flex flex-wrap gap-2 mt-4">
                            <UBadge v-for="(badge, index) in card.badges" :key="index" :color="card.theme"
                                variant="subtle">
                                {{ badge.label }}
                            </UBadge>
                        </div>
                    </template>
                    <template #footer>
                        <UButton trailing-icon="i-lucide-move-right" :to="card.to" variant="link" :color="card.theme"
                            class="p-0">Get Started</UButton>
                    </template>
                </UPageCard>
            </UPageGrid>
        </UPageSection>

        <UPageSection id="features" title="How It Works"
            description="Our platform is designed to streamline every step of the process, ensuring efficiency for staff and clarity for citizens.">
            <template #headline>
                <div class="flex justify-center">
                    <UBadge icon="i-lucide-sparkles" variant="soft" size="lg"
                        class="rounded-full px-4 py-2 uppercase font-semibold">
                        Simple Process
                    </UBadge>
                </div>
            </template>
            <template #default>
                <UPageGrid :ui="{ base: 'lg:grid-cols-4' }">
                    <div class="w-full h-[2px] bg-accented absolute top-12 hidden lg:block"></div>
                    <UPageCard v-for="(step, index) in steps" :key="index" v-bind="step" class="rounded-3xl shadow-sm">
                        <template #leading>
                            <CustomIcon :name="step.icon" :color="step.theme" size="lg" />
                        </template>
                        <template #title>
                            <div class="text-xs text-dimmed font-bold uppercase tracking-widest mt-4">
                                Step {{ index + 1 }}
                            </div>
                            <div class="font-bold mt-2">{{ step.title }}</div>
                        </template>
                    </UPageCard>
                </UPageGrid>
            </template>
        </UPageSection>

        <UPageSection>
            <UPageCTA title="Ready to transform your patient experience?"
                description="Join Sulu Sanitarium in delivering world-class healthcare with our intelligent queue management solution."
                orientation="horizontal" :links="[{
                    label: 'Get Started',
                    to: '/login',
                    trailingIcon: 'i-lucide-arrow-right',
                    color: 'neutral',
                    class: 'py-4 px-8 min-w-full lg:min-w-56 justify-center'
                }, {
                    label: 'View Documentation',
                    to: '/docs',
                    icon: 'i-lucide-book-open',
                    color: 'neutral',
                    variant: 'outline',
                    class: 'py-4 px-8 min-w-full lg:min-w-56 justify-center'
                }]" variant="naked">
                <UColorModeImage light="/img/img_light.png" dark="/img/img_dark.png" alt="App screenshot"
                    class="rounded-lg shadow-2xl ring ring-default" width="100%" />
            </UPageCTA>
            <LazyLandingStarsBackground />
        </UPageSection>
    </div>
</template>