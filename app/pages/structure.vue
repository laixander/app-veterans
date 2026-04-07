<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { table, selectedIds, selectedActiveIds, selectedInactiveIds, statusFilter, globalFilter, confirmBulkStatusChange, ...organizations } = useOrganizations()

const links = [[{
    label: 'Organization',
    icon: 'i-lucide-building',
    to: '/structure/organization',
    exact: true
}, {
    label: 'Classification',
    icon: 'i-lucide-layers',
    to: '/structure/classification'
}, {
    label: 'Status',
    icon: 'i-lucide-tag',
    to: '/structure/status'
}]] satisfies NavigationMenuItem[][]

// No longer needed
</script>
<template>
    <ContentPanel title="Data Structure" noPadding>
        <template #toolbar>
            <UNavigationMenu :items="links" highlight class="-mx-2.5 flex-1" />
            <div v-if="$route.path === '/structure/organization'" class="flex gap-2 items-center">
                <template v-if="selectedIds.length > 0">
                    <UButton v-if="selectedInactiveIds.length > 0" icon="i-lucide-user-check" color="success"
                        variant="soft" :label="`Activate ${selectedInactiveIds.length}`"
                        @click="confirmBulkStatusChange(selectedInactiveIds, 'Active')" />
                    <UButton v-if="selectedActiveIds.length > 0" icon="i-lucide-user-x" color="warning" variant="soft"
                        :label="`Deactivate ${selectedActiveIds.length}`"
                        @click="confirmBulkStatusChange(selectedActiveIds, 'Inactive')" />
                </template>
                <UInput v-model="globalFilter" placeholder="Search organizations..." icon="i-lucide-search"
                    class="w-full max-w-xs" />
                <USelect v-model="statusFilter" :items="['Active', 'Inactive', 'all']" class="min-w-28" />
                <TableColumnVisibility :table="table" />
                <UButton icon="i-lucide-plus" label="Add Organization" @click="organizations.openCreate()" />
            </div>
            <UButton v-if="$route.path === '/structure/classification'" icon="i-lucide-plus"
                label="Add Classification" />
            <UButton v-if="$route.path === '/structure/status'" icon="i-lucide-plus" label="Add Status" />
        </template>
        <template #default>
            <div class="flex-1 overflow-y-auto">
                <NuxtPage />
            </div>
        </template>
    </ContentPanel>
</template>