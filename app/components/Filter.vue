<script setup lang="ts">
const props = defineProps<{
    title: string
    description: string
    isFiltered?: boolean
}>()

const emit = defineEmits(['filter', 'clear'])

function handleApply(close: () => void) {
    emit('filter')
    close()
}

function handleClear() {
    emit('clear')
}
</script>

<template>
    <UModal :title="props.title" :description="props.description"
        :ui="{ body: 'grid grid-cols-1 gap-4', footer: 'flex justify-end select-none' }">
        <div class="flex items-center gap-1">
            <UFieldGroup>
                <UButton :icon="props.isFiltered ? 'i-lucide-list-plus' : 'i-lucide-filter'" :color="props.isFiltered ? 'primary' : 'neutral'" :variant="props.isFiltered ? 'soft' : 'outline'" />
                <UButton v-if="props.isFiltered" label="Clear" icon="i-lucide-trash-2" color="error" variant="soft" @click.stop="emit('clear')" />
            </UFieldGroup>
        </div>
        <template #body>
            <slot />
        </template>
        <template #footer="{ close }">
            <UButton label="Clear" color="neutral" variant="outline" @click="handleClear()" />
            <UButton :label="props.isFiltered ? 'Update' : 'Filter'" @click="handleApply(close)" />
        </template>
    </UModal>
</template>