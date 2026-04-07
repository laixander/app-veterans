<script setup lang="ts">
import type { Component } from 'vue'

const props = withDefaults(defineProps<{
    title?: string
    description?: string
    content?: string | Component | (() => any)
}>(), {
    title: 'Information',
    description: '',
})

const emit = defineEmits<{
    (e: 'close'): void
}>()
const { uiSlideover } = useUiConfig()
</script>

<template>
    <USlideover :title="title" :description="description" :ui="uiSlideover">
        <template #body>
            <div v-if="content">
                <component :is="content" v-if="typeof content === 'object' || typeof content === 'function'" />
                <div v-else v-html="content"></div>
            </div>
            <slot v-else />
        </template>
        <template #footer="{ close }">
            <UButton block color="neutral" variant="ghost" label="Close" @click="close" />
        </template>
    </USlideover>
</template>
