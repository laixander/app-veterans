<script setup lang="ts">
import type { TableRow } from '@nuxt/ui'
import type { Organization } from '~/types/organization'

const { organizations, statusFilter, globalFilter, rowSelection, columns, getRowActions, table, openCreate } = useOrganizations()
const { formatDate } = useAppFormatter()
const { uiTable } = useUiConfig()

const columnVisibility = ref<Record<string, boolean>>({
    createdAt: false,
    createdBy: false,
    updatedAt: false,
    updatedBy: false
})

const sorting = ref<any[]>([{ id: 'name', desc: false }])

function onSelect(_e: Event, row: TableRow<Organization>) {
    row.toggleSelected(!row.getIsSelected())
}
</script>

<template>
    <UTable ref="table" v-model:column-visibility="columnVisibility" v-model:row-selection="rowSelection"
        v-model:sorting="sorting" v-model:global-filter="globalFilter" :data="organizations" :columns="columns"
        :ui="uiTable" @select="onSelect" sticky>
        <template #name-header="{ column }">
            <TableSortButton :column="column">Name</TableSortButton>
        </template>

        <template #code-header="{ column }">
            <TableSortButton :column="column">Code</TableSortButton>
        </template>

        <template #parentOrganization-header="{ column }">
            <TableSortButton :column="column">Parent</TableSortButton>
        </template>

        <template #type-header="{ column }">
            <TableSortButton :column="column">Type</TableSortButton>
        </template>

        <template #createdAt-header="{ column }">
            <TableSortButton :column="column">Created</TableSortButton>
        </template>

        <template #select-header="{ table }">
            <UCheckbox
                :model-value="table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false"
                @update:model-value="table.toggleAllRowsSelected(!!$event)"
                :color="statusFilter === 'Inactive' ? 'success' : 'warning'" />
        </template>

        <template #select-cell="{ row }">
            <div @click.stop>
                <UCheckbox :model-value="row.getIsSelected()" @update:model-value="row.toggleSelected(!!$event)"
                    :color="statusFilter === 'Inactive' ? 'success' : 'warning'" />
            </div>
        </template>

        <template #actions-cell="{ row }">
            <UDropdownMenu :items="getRowActions(row.original)" :content="{ align: 'end' }">
                <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" />
            </UDropdownMenu>
        </template>

        <template #status-cell="{ row }">
            <UBadge :label="row.original.status" :color="row.original.status === 'Active' ? 'success' : 'warning'"
                variant="subtle" />
        </template>

        <template #createdAt-cell="{ row }">
            <span class="text-xs text-muted">{{ formatDate(row.original.createdAt) }}</span>
        </template>

        <template #createdBy-cell="{ row }">
            <span class="text-xs text-muted">{{ row.original.createdBy || 'System' }}</span>
        </template>

        <template #updatedAt-cell="{ row }">
            <span class="text-xs text-muted">{{ row.original.updatedAt ? formatDate(row.original.updatedAt) : '-' }}</span>
        </template>

        <template #updatedBy-cell="{ row }">
            <span class="text-xs text-muted">{{ row.original.updatedBy || '-' }}</span>
        </template>

        <template #empty>
            <TableEmptyState v-if="organizations.length === 0" icon="i-lucide-building" title="No Organizations Found"
                :description="statusFilter === 'Inactive' ? 'No inactive organizations found.' : 'No organizations have been added yet.'"
                :is-filtering="!!globalFilter" filter-message="No organizations match your search.">
                <template #action>
                    <UButton v-if="!globalFilter" icon="i-lucide-plus" label="Add Organization" @click="openCreate" />
                </template>
            </TableEmptyState>
        </template>
    </UTable>
</template>