<script setup lang="ts">
import { NAVIGATION_LINKS } from '~/constants/navigation'

const links = ref(NAVIGATION_LINKS)
const { uiNavigation, uiDashboardSidebar } = useUiConfig()
</script>
<template>
    <UDashboardGroup>
        <UDashboardSidebar resizable collapsible :ui="uiDashboardSidebar">
            <template #header="{ collapsed }">
                <AppLogo v-if="!collapsed" class="h-6 w-auto shrink-0 px-2.5" />
                <UIcon v-else name="i-simple-icons-nuxtdotjs" class="size-5 text-primary mx-auto" />
            </template>
            <template #default="{ collapsed }">
                <UNavigationMenu :items="links" :collapsed="collapsed" orientation="vertical" tooltip popover
                    :ui="uiNavigation" />
            </template>
        </UDashboardSidebar>
        <slot />
        <FabDemoSeeder />
    </UDashboardGroup>
</template>