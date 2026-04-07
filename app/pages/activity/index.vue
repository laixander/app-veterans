<script setup lang="ts">
// Imports
import type { TableRow } from '@nuxt/ui'
import type { Activity } from '~/types/activity'

// Composables
const { filteredActivities, archivedActivities, search, columns, isLoading, getRowActions, getTypeColor, confirmArchive } = useActivity()
const { formatDate } = useAppFormatter()
const { uiTable } = useUiConfig()

// Refs / State
const globalFilter = ref('')
const table = useTemplateRef('table')
const columnVisibility = ref({
    actor: true
})
const rowSelection = ref<Record<string, boolean>>({})
const sorting = ref<any[]>([{ id: 'timestamp', desc: true }])

// Computed
const selectedIds = computed(() => {
    return Object.keys(rowSelection.value)
        .filter(key => rowSelection.value[key])
        .map(key => filteredActivities.value[Number(key)]?.id)
        .filter(Boolean) as string[]
})

// Methods
function onSelect(_e: Event, row: TableRow<Activity>) {
    row.toggleSelected(!row.getIsSelected())
}

function handleBulkDelete() {
    if (!selectedIds.value.length) return
    confirmArchive(selectedIds.value)
    rowSelection.value = {}
}
</script>
<template>
    <ContentPanel title="Activity" noPadding>
        <template #toolbar>
            <div class="flex justify-between w-full gap-2">
                <UInput v-model="globalFilter" class="max-w-full md:max-w-sm" placeholder="Filter activity..." />
                <div class="flex gap-2">
                    <!-- archive button -->
                    <UButton to="/activity/archive" icon="i-lucide-archive" color="neutral" variant="soft"
                        label="Go to Archive">
                        <template #trailing>
                            <UBadge v-if="archivedActivities.length > 0" :label="String(archivedActivities.length)"
                                color="neutral" variant="subtle" size="sm" class="rounded-full px-1.5" />
                        </template>
                    </UButton>
                    <UButton v-if="selectedIds.length > 0" icon="i-lucide-archive" color="warning" variant="soft"
                        :label="`Archive ${selectedIds.length}`" @click="handleBulkDelete" />
                    <TableColumnVisibility :table="table" />
                </div>
            </div>
        </template>

        <template #default>
            <UTable :data="filteredActivities" :columns="columns" :loading="isLoading" :ui="uiTable" ref="table"
                v-model:column-visibility="columnVisibility" v-model:global-filter="globalFilter"
                v-model:row-selection="rowSelection" v-model:sorting="sorting" @select="onSelect"
                v-model:search="search" sticky>
                <template #timestamp-header="{ column }">
                    <TableSortButton :column="column">Timestamp</TableSortButton>
                </template>
                <template #type-header="{ column }">
                    <TableSortButton :column="column">Type</TableSortButton>
                </template>
                <template #title-header="{ column }">
                    <TableSortButton :column="column">Activity</TableSortButton>
                </template>
                <template #actor-header="{ column }">
                    <TableSortButton :column="column">Actor</TableSortButton>
                </template>
                <template #select-header="{ table }">
                    <UCheckbox
                        :model-value="table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false"
                        @update:model-value="table.toggleAllRowsSelected(!!$event)" color="warning" />
                </template>
                <template #select-cell="{ row }">
                    <div @click.stop>
                        <UCheckbox :model-value="row.getIsSelected()" @update:model-value="row.toggleSelected(!!$event)"
                            color="warning" />
                    </div>
                </template>
                <template #type-cell="{ row }">
                    <div class="flex items-center gap-2">
                        <UIcon :name="row.original.type === 'success' ? 'i-lucide-check-circle' :
                            row.original.type === 'warning' ? 'i-lucide-alert-triangle' :
                                row.original.type === 'error' ? 'i-lucide-x-circle' : 'i-lucide-info'" :class="[
                                    row.original.type === 'success' ? 'text-success' :
                                        row.original.type === 'warning' ? 'text-warning' :
                                            row.original.type === 'error' ? 'text-error' : 'text-info',
                                    'text-lg'
                                ]" />
                        <span class="capitalize text-xs font-medium">{{ row.original.type }}</span>
                    </div>
                </template>
                <template #timestamp-cell="{ row }">
                    <span class="text-xs text-muted">{{ formatDate(row.original.timestamp) }}</span>
                </template>
                <template #title-cell="{ row }">
                    <span class="font-semibold text-sm">{{ row.original.title }}</span>
                </template>
                <template #description-cell="{ row }">
                    <span class="text-sm truncate max-w-[300px] inline-block" :title="row.original.description">
                        {{ row.original.description }}
                    </span>
                </template>
                <template #actions-cell="{ row }">
                    <UDropdownMenu :items="getRowActions(row.original)" :content="{ align: 'end', side: 'bottom', sideOffset: 8 }">
                        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" />
                    </UDropdownMenu>
                </template>
                <template #empty>
                    <TableEmptyState v-if="filteredActivities.length === 0" icon="i-lucide-activity" title="No Activity"
                        description="No activity has been recorded yet." :is-filtering="!!globalFilter"
                        filter-message="No activity matches your search." />
                </template>
            </UTable>
        </template>
    </ContentPanel>
</template>