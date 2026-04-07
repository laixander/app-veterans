<script setup lang="ts">
interface Props {
    icon?: string
    title?: string
    description?: string
    isFiltering?: boolean
    filterMessage?: string
}

withDefaults(defineProps<Props>(), {
    icon: 'i-lucide-search',
    filterMessage: 'No results match your search.'
})
</script>

<template>
    <div class="flex flex-col items-center justify-center py-16 px-4 text-center select-none animate-in fade-in duration-500">
        <!-- Icon Container -->
        <div class="mb-5 flex items-center justify-center size-14 rounded-2xl bg-(--ui-bg-muted)/50 text-(--ui-text-muted) ring-1 ring-(--ui-border-accented)/20 shadow-sm">
            <UIcon :name="icon" class="size-7 opacity-70" />
        </div>
        
        <!-- Text Content -->
        <div class="max-w-sm mx-auto space-y-1.5">
            <h3 v-if="title" class="text-base font-semibold text-(--ui-text-highlighted) tracking-tight">
                {{ title }}
            </h3>
            
            <p class="text-sm text-(--ui-text-muted) leading-relaxed">
                <template v-if="isFiltering">
                    {{ filterMessage }}
                </template>
                <template v-else>
                    <slot>{{ description }}</slot>
                </template>
            </p>
        </div>

        <!-- Action Slot -->
        <div v-if="$slots.action" class="mt-8">
            <slot name="action" />
        </div>
    </div>
</template>
