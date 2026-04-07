<script setup lang="ts">
import type { Component } from 'vue'
const { uiModal } = useUiConfig()

const props = withDefaults(defineProps<{
    title?: string
    description?: string
    content?: string | Component
    onSubmit?: () => void | Promise<void>
    submitLabel?: string
}>(), {
    title: 'Default Title',
    description: '',
    submitLabel: 'Submit',
})
</script>

<template>
    <UModal :title="title" :description="description" :ui="uiModal">
        <template #body v-if="content || $slots.default">
            <component :is="content" v-if="typeof content === 'object' || typeof content === 'function'" />
            <div v-else-if="content" v-html="content"></div>
            <slot />
        </template>
        <template #footer="{ close }">
            <div class="flex justify-end gap-2 w-full">
                <UButton color="neutral" variant="ghost" label="Close" @click="close" />
                <UButton :label="submitLabel" @click="() => { onSubmit?.(); close() }" />
            </div>
        </template>
    </UModal>
</template>
