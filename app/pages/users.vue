<script setup lang="ts">
// Imports
import type { TableRow } from '@nuxt/ui'
import type { User } from '~/types/user'

// Composables
const { filteredUsers, search, statusFilter, roleFilter, columns, openCreate, getRowActions, isLoading, confirmBulkStatusChange, rowSelection, selectedIds } = useUsers()
const { formatDate } = useAppFormatter()
const { uiTable } = useUiConfig()

// Refs / State
const globalFilter = ref('')
const table = useTemplateRef('table')
const columnVisibility = ref<Record<string, boolean>>({
    updatedAt: false,
    updatedBy: false
})

const sorting = ref<any[]>([{ id: 'createdAt', desc: true }])
const filterValues = reactive({
    status: statusFilter.value,
    role: roleFilter.value
})

const filterFields = [
    { label: 'Status', key: 'status', type: 'select', items: ['active', 'inactive', 'all'] },
    { label: 'Role', key: 'role', type: 'select', items: ['admin', 'user', 'guest', 'all'] }
]

// Computed
const selectedUsers = computed(() => {
    return filteredUsers.value.filter(u => selectedIds.value.includes(u.id))
})
const selectedActiveIds = computed(() => selectedUsers.value.filter(u => u.status === 'active').map(u => u.id))
const selectedInactiveIds = computed(() => selectedUsers.value.filter(u => u.status === 'inactive').map(u => u.id))

const isFiltered = computed(() => {
    // defaults are status: 'active' and role: 'all'
    return statusFilter.value !== 'active' || roleFilter.value !== 'all'
})

// Methods
function onSelect(_e: Event, row: TableRow<User>) {
    row.toggleSelected(!row.getIsSelected())
}

function handleFilter() {
    statusFilter.value = filterValues.status as any
    roleFilter.value = filterValues.role as any
}

function handleClear() {
    filterValues.status = 'active'
    filterValues.role = 'all'
    handleFilter()
}
</script>

<template>
    <ContentPanel title="Users" noPadding>
        <template #toolbar>
            <div class="flex flex-col md:flex-row justify-between w-full gap-4">
                <div class="flex flex-1 gap-2 items-center">
                    <UInput v-model="globalFilter" class="w-full max-w-sm" placeholder="Search..."
                        icon="i-lucide-search" />
                    <Filter title="Filter Users" description="Filter users by status" :is-filtered="isFiltered"
                        @filter="handleFilter" @clear="handleClear">
                        <LazyDynamicField v-for="{ key, ...fieldProps } in filterFields" :key="key" v-bind="fieldProps"
                            v-model="filterValues[key as keyof typeof filterValues]" />
                    </Filter>
                </div>
                <div class="flex gap-2 items-center">
                    <template v-if="selectedIds.length > 0">
                        <UButton v-if="selectedInactiveIds.length > 0" icon="i-lucide-user-check" color="success"
                            variant="soft" :label="`Activate ${selectedInactiveIds.length}`"
                            @click="confirmBulkStatusChange(selectedInactiveIds, 'active')" />
                        <UButton v-if="selectedActiveIds.length > 0" icon="i-lucide-user-x" color="warning"
                            variant="soft" :label="`Deactivate ${selectedActiveIds.length}`"
                            @click="confirmBulkStatusChange(selectedActiveIds, 'inactive')" />
                    </template>
                    <UButton icon="i-lucide-plus" label="Add User" @click="openCreate" />
                    <TableColumnVisibility :table="table" />
                </div>
            </div>
        </template>
        <template #default>
            <UTable :data="filteredUsers" :columns="columns" :loading="isLoading" ref="table"
                v-model:column-visibility="columnVisibility" v-model:global-filter="globalFilter"
                v-model:row-selection="rowSelection" v-model:sorting="sorting" @select="onSelect" :ui="uiTable" sticky>
                <template #firstName-header="{ column }">
                    <TableSortButton :column="column">First Name</TableSortButton>
                </template>
                <template #lastName-header="{ column }">
                    <TableSortButton :column="column">Last Name</TableSortButton>
                </template>
                <template #email-header="{ column }">
                    <TableSortButton :column="column">Email</TableSortButton>
                </template>
                <template #role-header="{ column }">
                    <TableSortButton :column="column">Role</TableSortButton>
                </template>
                <template #createdAt-header="{ column }">
                    <TableSortButton :column="column">Created</TableSortButton>
                </template>
                <template #select-header="{ table }">
                    <UCheckbox
                        :model-value="table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false"
                        @update:model-value="table.toggleAllRowsSelected(!!$event)"
                        :color="statusFilter === 'inactive' ? 'success' : 'warning'" />
                </template>
                <template #select-cell="{ row }">
                    <div @click.stop>
                        <UCheckbox :model-value="row.getIsSelected()" @update:model-value="row.toggleSelected(!!$event)"
                            :color="statusFilter === 'inactive' ? 'success' : 'warning'" />
                    </div>
                </template>
                <template #status-cell="{ row }">
                    <UBadge :color="row.original.status === 'active' ? 'success' : 'neutral'"
                        :label="row.original.status === 'active' ? 'Active' : 'Inactive'" variant="subtle" />
                </template>
                <template #createdAt-cell="{ row }">
                    <span class="text-xs text-muted">{{ formatDate(row.original.createdAt) }}</span>
                </template>
                <template #updatedAt-cell="{ row }">
                    <span class="text-xs text-muted">{{ row.original.updatedAt ? formatDate(row.original.updatedAt) :
                        '-' }}</span>
                </template>
                <template #actions-cell="{ row }">
                    <UDropdownMenu :items="getRowActions(row.original)" :content="{ align: 'end', side: 'bottom', sideOffset: 8 }">
                        <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" />
                    </UDropdownMenu>
                </template>
                <template #empty>
                    <TableEmptyState v-if="filteredUsers.length === 0" icon="i-lucide-users" title="No Users Found"
                        :description="statusFilter === 'inactive' ? 'No inactive users found.' : 'No users have been added yet.'"
                        :is-filtering="!!globalFilter" filter-message="No users match your search.">
                        <template #action>
                            <UButton v-if="!globalFilter" icon="i-lucide-plus" label="Add User" @click="openCreate" />
                        </template>
                    </TableEmptyState>
                </template>
            </UTable>
        </template>
    </ContentPanel>
</template>