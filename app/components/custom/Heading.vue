<script setup lang="ts">
interface TitlePart {
    text: string
    class?: string
}   

const props = defineProps<{
    title: TitlePart[]
}>()
</script>
<template>
    <span v-for="(part, i) in title" :key="i" :class="part.class">{{ part.text }}</span>
</template>