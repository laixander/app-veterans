<script setup lang="ts">
const props = defineProps<{
    label?: string
    type?: string
    items?: any[]
}>()

const value = defineModel<any>()
</script>
<template>
    <UFormField :label="label">
        <template v-if="type === 'select'">
            <USelect :items="items || ['Option 1', 'Option 2', 'Option 3']" v-model="value" class="w-full capitalize" />
        </template>
        <template v-else-if="type === 'switch'">
            <USwitch v-model="value" />
        </template>
        <template v-else-if="type === 'radio'">
            <URadioGroup :items="items || ['Option 1', 'Option 2', 'Option 3']" v-model="value" />
        </template>
        <template v-else-if="type === 'checkbox'">
            <UCheckbox v-model="value" />
        </template>
        <template v-else-if="type === 'checkbox-group'">
            <UCheckboxGroup :items="items || ['Option 1', 'Option 2', 'Option 3']" v-model="value" />
        </template>
        <template v-else-if="type === 'textarea'">
            <UTextarea v-model="value" class="w-full" />
        </template>
        <!-- Generic fallback for standard text, email, number etc. -->
        <template v-else>
            <UInput :type="type || 'text'" v-model="value" class="w-full capitalize" />
        </template>
    </UFormField>
</template>