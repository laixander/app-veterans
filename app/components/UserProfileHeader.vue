<script setup lang="ts">
interface Props {
  name: string
  avatar?: string | object
  title?: string
  status?: string
  statusColor?: string
}

withDefaults(defineProps<Props>(), {
  avatar: undefined,
  title: undefined,
  status: undefined,
  statusColor: 'primary'
})

const defaultAvatar = (avatar: any) => {
  if (typeof avatar === 'string') {
    return {
      src: avatar,
      loading: 'lazy',
      icon: 'i-lucide-user',
      class: 'size-12'
    }
  }
  return {
    loading: 'lazy',
    icon: 'i-lucide-user',
    class: 'size-12',
    ...avatar
  }
}
</script>

<template>
  <UCard :ui="{ body: 'p-4 sm:p-4' }" variant="subtle">
    <UUser
      :name="name"
      :avatar="defaultAvatar(avatar)"
      size="xl"
      :ui="{ root: 'items-start', name: 'font-bold', description: 'space-y-2' }"
    >
      <template #description>
        <p v-if="title" class="text-muted">{{ title }}</p>
        <div v-if="status || $slots.status" class="flex items-center gap-2">
            <slot name="status">
                <UBadge v-if="status" :color="(statusColor as any)" variant="subtle">{{ status }}</UBadge>
            </slot>
        </div>
        <slot name="description" />
      </template>

      <template #trailing>
        <slot name="trailing" />
      </template>
    </UUser>
  </UCard>
</template>
