<script setup lang="ts">
import { LANDING_HERO, LANDING_FEATURES, LANDING_PROCESS, LANDING_CTA } from '~/constants/landing'

definePageMeta({
    layout: 'landing'
})

const appConfig = useAppConfig()
</script>
<template>
    <div class="relative overflow-hidden">
        <!-- <LandingMeshBackground /> -->
        <UPageHero v-for="(hero, index) in LANDING_HERO" :key="index" v-bind="hero"
            :description="hero.description"
            :links="hero.links"
            :ui="{ root: 'relative z-0 h-[calc(100vh-64px)] border-b-6 border-primary overflow-hidden', title: 'text-xl font-extrabold uppercase' }">
            <template #title>
                <CustomHeading :title="hero.title" />
                <div class="mt-4 sm:mt-0">
                    <div
                        class="px-4 lg:px-6 py-2 lg:py-3 origin-top-left lg:-rotate-2 bg-yellow-400 rounded-xl inline-flex justify-center items-center gap-2.5 text-base lg:text-xl text-black/90 font-bold capitalize tracking-tight">
                        {{ hero.tagline }}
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
                <LandingCloudsBackground />
                <LandingParallaxBackground src="/img/hero-background.svg" :speed="0.35" :opacity="0.3" />
            </template>
        </UPageHero>

        <UPageSection class="-mt-72">
            <UPageGrid>
                <UPageCard v-for="(feature, index) in LANDING_FEATURES" :key="index" v-bind="feature"
                    :ui="{ leading: 'relative w-full' }" class="shadow-lg rounded-3xl hover:backdrop-blur-lg">
                    <template #leading>
                        <NuxtImg :src="feature.icon" alt="Business Permit" sizes="8" />
                    </template>
                    <template #title>
                        <div class="text-lg font-bold">{{ feature.title }}</div>
                        <UBadge :color="feature.theme" variant="soft" class="rounded-full font-semibold tracking-wider">
                            {{ feature.code }}
                        </UBadge>
                    </template>
                    <template #description>
                        {{ feature.description }}
                        <!-- array of badge -->
                        <div class="flex flex-wrap gap-2 mt-4">
                            <UBadge v-for="(badge, index) in feature.badges" :key="index" :color="feature.theme"
                                variant="subtle">
                                {{ badge.label }}
                            </UBadge>
                        </div>
                    </template>
                    <template #footer>
                        <UButton trailing-icon="i-lucide-move-right" :to="feature.to" variant="link" :color="feature.theme"
                            class="p-0">Get Started</UButton>
                    </template>
                </UPageCard>
            </UPageGrid>
        </UPageSection>

        <UPageSection id="features" :title="LANDING_PROCESS.title"
            :description="LANDING_PROCESS.description">
            <template #headline>
                <div class="flex justify-center">
                    <UBadge icon="i-lucide-sparkles" variant="soft" size="lg"
                        class="rounded-full px-4 py-2 uppercase font-semibold">
                        {{ LANDING_PROCESS.headline }}
                    </UBadge>
                </div>
            </template>
            <template #default>
                <UPageGrid :ui="{ base: 'lg:grid-cols-4' }">
                    <div class="w-full h-[2px] bg-accented absolute top-12 hidden lg:block"></div>
                    <UPageCard v-for="(step, index) in LANDING_PROCESS.steps" :key="index" v-bind="step" class="rounded-3xl shadow-sm">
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
            <UPageCTA :title="LANDING_CTA.title"
                :description="LANDING_CTA.description"
                orientation="horizontal" :links="LANDING_CTA.links" variant="naked">
                <UColorModeImage light="/img/img_light.png" dark="/img/img_dark.png" alt="App screenshot"
                    class="rounded-lg shadow-2xl ring ring-default" width="100%" />
            </UPageCTA>
            <LazyLandingStarsBackground />
        </UPageSection>
    </div>
</template>