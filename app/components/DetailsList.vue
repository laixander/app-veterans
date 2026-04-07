<script setup lang="ts">
interface DetailsItem {
    label: string
    value?: string | number
    key?: string
    icon?: string
    color?: string
    loading?: boolean
}

const props = withDefaults(defineProps<{
    title?: string
    items?: DetailsItem[]
    loading?: boolean
}>(), {
    items: () => [],
    loading: false
})
</script>

<template>
    <div :class="title ? 'space-y-3' : ''">
        <h3 v-if="title" class="text-xs font-semibold text-muted uppercase tracking-wider pl-1">
            {{ title }}
        </h3>
        <div class="bg-muted dark:bg-muted/50 rounded-xl overflow-hidden border border-default">
            <template v-if="loading && !items.length">
                <div v-for="i in 3" :key="i"
                    class="flex justify-between px-4 py-3 border-b border-default last:border-0 hover:bg-primary/5 transition-colors">
                    <USkeleton class="h-4 w-24" />
                    <USkeleton class="h-4 w-32" />
                </div>
            </template>
            <template v-else>
                <div v-for="(item, index) in items" :key="item.key || index"
                    class="flex justify-between px-4 py-3 border-b border-default last:border-0 hover:bg-primary/5 transition-colors">
                    <div class="flex items-center gap-2">
                        <UIcon v-if="item.icon" :name="item.icon" class="text-muted text-sm" />
                        <span class="text-sm text-muted">{{ item.label }}</span>
                    </div>
                    <div class="flex items-center text-right pl-4">
                        <USkeleton v-if="item.loading" class="h-4 w-24" />
                        <slot v-else :name="item.key || item.label.toLowerCase().replace(/\s+/g, '-')" :item="item">
                            <span class="font-medium text-sm text-balance"
                                :class="item.color ? `text-${item.color}-500` : ''">
                                {{ item.value }}
                            </span>
                        </slot>
                    </div>
                </div>
            </template>
        </div>
    </div>
</template>
