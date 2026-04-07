<script setup lang="ts">
// Imports
import type { TableRow } from '@nuxt/ui'
import type { User } from '~/types/user'

// Composables
const { uiTable, uiCardTable, uiPageHeader } = useUiConfig()
const { users, confirmPermanentDelete, confirmStatusToggle, confirmBulkPermanentDelete, isLoading } = useUsers()
const { archivedLogs } = useAudit()
const { archivedActivities } = useActivity()

// Refs / State
const globalFilter = ref('')
const localRowSelection = ref<Record<string, boolean>>({})

const columns = [
    { id: 'select', header: '', meta: { class: { td: 'w-12', th: 'w-12' } } },
    { accessorKey: 'firstName', header: 'First Name', enableSorting: true },
    { accessorKey: 'lastName', header: 'Last Name', enableSorting: true },
    { accessorKey: 'email', header: 'Email', enableSorting: true },
    { accessorKey: 'role', header: 'Role', enableSorting: true },
    { id: 'actions', header: '', meta: { class: { td: 'text-right' } } },
]
const sorting = ref<any[]>([{ id: 'firstName', desc: false }])

// Computed
const inactiveUsers = computed(() => users.value.filter(u => u.status === 'inactive'))

const localSelectedIds = computed(() => {
    return Object.keys(localRowSelection.value)
        .filter(key => localRowSelection.value[key])
        .map(key => inactiveUsers.value[Number(key)]?.id)
        .filter(Boolean) as string[]
})

const stats = computed(() => [
    { label: 'Inactive Users', value: inactiveUsers.value.length, icon: 'i-lucide-user-x', color: 'warning' },
    { label: 'Archived Logs', value: archivedLogs.value.length, icon: 'i-lucide-scroll-text', color: 'neutral' },
    { label: 'Archived Activities', value: archivedActivities.value.length, icon: 'i-lucide-activity', color: 'neutral' },
])

// Methods
function onSelect(_e: Event, row: TableRow<User>) {
    row.toggleSelected(!row.getIsSelected())
}

function getRowActions(user: User) {
    return [
        [
            {
                label: 'Restore Account',
                icon: 'i-lucide-rotate-ccw',
                onSelect: () => confirmStatusToggle(user),
            },
        ],
        [
            {
                label: 'Permanent Delete',
                icon: 'i-lucide-trash-2',
                color: 'error' as const,
                onSelect: () => confirmPermanentDelete(user),
            },
        ]
    ]
}
</script>

<template>
    <ContentPanel title="Purge Center">
        <div class="space-y-6">
            <!-- Header Section -->
            <!-- <UPageHeader title="Purge Center" description="Manage inactive entities and perform permanent data cleanup."
                :ui="uiPageHeader" /> -->

            <!-- Stats Overview -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard v-for="stat in stats" :key="stat.label" v-bind="stat" />
            </div>

            <!-- Inactive Users Section -->
            <UCard :ui="uiCardTable" variant="subtle">
                <template #header>
                    <div class="flex justify-between items-center w-full">
                        <div class="flex flex-col gap-0.5">
                            <h2 class="font-bold tracking-tight">Inactive Users</h2>
                            <p class="text-sm text-(--ui-text-muted)">Users in this list are deactivated and can be
                                permanently purged.</p>
                        </div>
                        <div class="flex gap-2 items-center">
                            <UButton v-if="localSelectedIds.length > 0" icon="i-lucide-trash-2" color="error" variant="soft"
                                :label="`Permanently Delete ${localSelectedIds.length}`"
                                @click="() => { confirmBulkPermanentDelete(localSelectedIds); localRowSelection = {} }" />
                            <UInput v-model="globalFilter" class="max-w-full md:max-w-sm" placeholder="Filter users..." />
                        </div>
                    </div>
                </template>
                <UTable :ui="uiTable" :data="inactiveUsers" :columns="columns" :loading="isLoading"
                    v-model:sorting="sorting" v-model:global-filter="globalFilter" v-model:row-selection="localRowSelection" @select="onSelect" class="min-h-[200px]" @hover="">
                    <template #select-header="{ table }">
                        <UCheckbox
                            :model-value="table.getIsAllRowsSelected() ? true : table.getIsSomeRowsSelected() ? 'indeterminate' : false"
                            @update:model-value="table.toggleAllRowsSelected(!!$event)" color="error" />
                    </template>
                    <template #select-cell="{ row }">
                        <div @click.stop>
                            <UCheckbox :model-value="row.getIsSelected()" @update:model-value="row.toggleSelected(!!$event)"
                                color="error" />
                        </div>
                    </template>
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
                    <template #actions-cell="{ row }">
                        <UDropdownMenu :items="getRowActions(row.original)" :content="{ align: 'end', side: 'bottom', sideOffset: 8 }">
                            <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="xs" />
                        </UDropdownMenu>
                    </template>
                    <template #empty>
                        <TableEmptyState v-if="inactiveUsers.length === 0" icon="i-lucide-user-check"
                            title="No Inactive Users"
                            description="All user accounts are currently active. Great job!" />
                    </template>
                </UTable>
            </UCard>

            <!-- Quick Links to Archives -->
            <UCard :ui="{ body: 'flex justify-between items-center gap-2' }" variant="subtle">
                <h3 class="flex items-center gap-2 font-semibold">
                    <UIcon name="i-lucide-archive" class="size-5" />
                    Quick Links to Archives
                </h3>
                <div class="flex gap-2">
                    <UButton to="/audit/archive" variant="outline" color="neutral" icon="i-lucide-external-link"
                        label="Go to Audit Archive" block />
                    <UButton to="/activity/archive" variant="outline" color="neutral" icon="i-lucide-external-link"
                        label="Go to Activity Archive" block />
                </div>
            </UCard>
        </div>
    </ContentPanel>
</template>
