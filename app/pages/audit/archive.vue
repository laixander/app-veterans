<script setup lang="ts">
// Imports
import type { TableRow } from '@nuxt/ui'
import type { AuditLog } from '~/types/audit'

// Composables
const { filteredArchivedLogs, search, columns, isLoading, getRowActions, getActionColor, confirmRestore, confirmPermanentDelete } = useAudit()
const { formatDate } = useAppFormatter()
const { uiTable } = useUiConfig()

// Refs / State
const globalFilter = ref('')
const table = useTemplateRef('table')
const columnVisibility = ref({
    module: true,
    user: true
})
const rowSelection = ref<Record<string, boolean>>({})
const sorting = ref<any[]>([{ id: 'timestamp', desc: true }])

// Computed
const selectedIds = computed(() => {
    return Object.keys(rowSelection.value)
        .filter(key => rowSelection.value[key])
        .map(key => filteredArchivedLogs.value[Number(key)]?.id)
        .filter(Boolean) as string[]
})

// Methods
function onSelect(_e: Event, row: TableRow<AuditLog>) {
    row.toggleSelected(!row.getIsSelected())
}

function handleBulkRestore() {
    if (!selectedIds.value.length) return
    confirmRestore(selectedIds.value)
    rowSelection.value = {}
}

function handleBulkDelete() {
    if (!selectedIds.value.length) return
    confirmPermanentDelete(selectedIds.value)
    rowSelection.value = {}
}
</script>

<template>
    <ContentPanel title="Audit Logs Archive" noPadding>
        <template #toolbar>
            <div class="flex justify-between w-full gap-2">
                <UInput v-model="globalFilter" class="max-w-full md:max-w-sm" placeholder="Search archive..." />
                <div class="flex gap-2">
                    <UButton to="/audit" icon="i-lucide-arrow-left" color="neutral" variant="ghost"
                        label="Back to Audit" />
                    <UButton v-if="selectedIds.length > 0" icon="i-lucide-rotate-ccw" color="success" variant="soft"
                        :label="`Restore ${selectedIds.length}`" @click="handleBulkRestore" />
                    <UButton v-if="selectedIds.length > 0" icon="i-lucide-trash-2" color="error" variant="soft"
                        :label="`Permanently Delete ${selectedIds.length}`" @click="handleBulkDelete" />
                    <TableColumnVisibility :table="table" />
                </div>
            </div>
        </template>

        <template #default>
            <UTable :data="filteredArchivedLogs" :columns="columns" :loading="isLoading" :ui="uiTable" ref="table"
                v-model:column-visibility="columnVisibility" v-model:global-filter="globalFilter"
                v-model:row-selection="rowSelection" v-model:sorting="sorting" @select="onSelect"
                v-model:search="search" sticky>
                <template #timestamp-header="{ column }">
                    <TableSortButton :column="column">Timestamp</TableSortButton>
                </template>
                <template #action-header="{ column }">
                    <TableSortButton :column="column">Action</TableSortButton>
                </template>
                <template #module-header="{ column }">
                    <TableSortButton :column="column">Module</TableSortButton>
                </template>
                <template #target-header="{ column }">
                    <TableSortButton :column="column">Target</TableSortButton>
                </template>
                <template #user-header="{ column }">
                    <TableSortButton :column="column">Performed By</TableSortButton>
                </template>
                <template #select-header="{ table }">
                    <UCheckbox
                        :model-value="table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false"
                        @update:model-value="table.toggleAllRowsSelected(!!$event)" color="success" />
                </template>
                <template #select-cell="{ row }">
                    <div @click.stop>
                        <UCheckbox :model-value="row.getIsSelected()" @update:model-value="row.toggleSelected(!!$event)"
                            color="success" />
                    </div>
                </template>
                <template #action-cell="{ row }">
                    <div class="grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                        <UBadge :color="getActionColor(row.original.action)" :label="row.original.action"
                            variant="subtle" />
                    </div>
                </template>
                <template #timestamp-cell="{ row }">
                    <span class="text-xs text-muted">{{ formatDate(row.original.timestamp) }}</span>
                </template>
                <template #details-cell="{ row }">
                    <span class="text-sm truncate max-w-[300px] inline-block opacity-60" :title="row.original.details">
                        {{ row.original.details }}
                    </span>
                </template>
                <template #actions-cell="{ row }">
                    <UDropdownMenu :items="getRowActions(row.original, true)" :content="{ align: 'end', side: 'bottom', sideOffset: 8 }">
                        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" />
                    </UDropdownMenu>
                </template>
                <template #empty>
                    <TableEmptyState v-if="filteredArchivedLogs.length === 0" icon="i-lucide-scroll-text"
                        title="Archive is empty"
                        description="Technical logs you archive will appear here for long-term reference."
                        :is-filtering="!!globalFilter" filter-message="No archived logs match your search." />
                </template>
            </UTable>
        </template>
    </ContentPanel>
</template>