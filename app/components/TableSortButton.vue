<script setup lang="ts">
defineProps<{
    column: any
    label?: string
}>()
</script>

<template>
    <UButton color="neutral" variant="ghost"
        :icon="column.getIsSorted() === 'asc' ? 'i-lucide-arrow-up' : column.getIsSorted() === 'desc' ? 'i-lucide-arrow-down' : 'i-lucide-arrow-up-down'"
        class="-ml-4 hover:bg-transparent" @click="column.toggleSorting(column.getIsSorted() === 'asc')"
        :ui="{ leadingIcon: 'text-dimmed', base: 'text-highlighted font-semibold' }">
        <slot>{{ label }}</slot>
    </UButton>
</template>
