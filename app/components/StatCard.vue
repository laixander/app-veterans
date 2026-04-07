<script setup lang="ts">
interface Props {
    label: string
    value: string | number
    icon: string
    color?: 'warning' | 'neutral' | 'success' | 'info' | 'error' | string
}

const props = withDefaults(defineProps<Props>(), {
    color: 'neutral'
})

const colorClasses = computed(() => {
    switch (props.color) {
        case 'warning':
            return 'bg-warning/10 ring-warning/20 text-warning'
        case 'success':
            return 'bg-success/10 ring-success/20 text-success'
        case 'info':
            return 'bg-info/10 ring-info/20 text-info'
        case 'error':
            return 'bg-error/10 ring-error/20 text-error'
        default:
            return 'bg-neutral/10 ring-neutral/20 text-neutral-500'
    }
})
</script>

<template>
    <UCard variant="subtle">
        <div class="flex items-center gap-4">
            <div :class="[
                'p-3 rounded-xl ring-1 ring-inset inline-flex',
                colorClasses
            ]">
                <UIcon :name="icon" class="size-6" />
            </div>
            <div>
                <p class="text-sm font-medium text-(--ui-text-muted)">{{ label }}</p>
                <p class="text-2xl font-bold tracking-tight">{{ value }}</p>
            </div>
        </div>
    </UCard>
</template>
