<script setup lang="ts">
import { LazyModal, LazyDynamicField } from '#components'
import { ref, h } from 'vue'

const overlay = useOverlay()

const modal = overlay.create(LazyModal)

// Our reactive form data
const formData = ref<Record<string, any>>({
    firstName: '',
    lastName: '',
    role: 'User',
    subscribe: false
})

// Configuration for multiple fields
const formConfig = [
    { key: 'firstName', label: 'First Name', type: 'text' },
    { key: 'lastName', label: 'Last Name', type: 'text' },
    { key: 'role', label: 'Role', type: 'select', items: ['Admin', 'User', 'Guest'] },
    { key: 'subscribe', label: 'Subscribe to Newsletter', type: 'switch' }
]

const open = () => {
    modal.open({
        title: 'Multiple Dynamic Fields',
        description: 'Generating a complete form from an array mapping.',
        // We wrap the array of fields in a div with a gap/spacing utility class
        content: () => h('div', { class: 'space-y-4' },
            formConfig.map(field => h(LazyDynamicField, {
                label: field.label,
                type: field.type,
                items: field.items,
                modelValue: formData.value[field.key],
                'onUpdate:modelValue': (v: any) => formData.value[field.key] = v
            }))
        )
    })
}
</script>
<template>
    <ContentPanel title="Dashboard">
        <template #default>
            <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
                <div>Dashboard</div>

                <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div class="font-semibold mb-2">Live Form State:</div>
                    <pre class="text-sm text-primary">{{ formData }}</pre>
                </div>

                <div>
                    <UButton label="Open Modal with Form" color="primary" @click="open" />
                </div>
            </div>
        </template>
    </ContentPanel>
</template>