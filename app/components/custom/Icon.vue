<template>
    <div :class="[
        'p-4 rounded-xl relative overflow-hidden',
        'before:absolute before:inset-0 before:bg-gradient-to-br before:from-transparent before:to-black before:mix-blend-overlay',
        'shadow-xl',
        `shadow-${color}-500/50`,
        `bg-${color}-500`
    ]">
        <UIcon :name="name" class="flex shrink-0 size-5 text-white" />
    </div>
</template>

<script setup lang="ts">
interface Props {
    name: string
    color: string
}
const props = defineProps<Props>()
</script>