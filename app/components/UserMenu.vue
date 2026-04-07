<script setup lang="ts">
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

const menu = computed(() => [
    [
        {
            label: 'Profile',
            icon: 'i-lucide-user',
            to: '/profile'
        },
        {
            label: isDark.value ? 'Light mode' : 'Dark mode',
            icon: isDark.value ? 'i-lucide-sun' : 'i-lucide-moon',
            onSelect(e: Event) {
                e.preventDefault()
                colorMode.preference = isDark.value ? 'light' : 'dark'
            }
        } as any,
    ], [
        {
            label: 'Logout',
            icon: 'i-lucide-log-out',
            to: '/logout',
            color: 'error'
        }
    ]
])

const user = {
    name: 'Peter Parker',
    description: 'Software Engineer',
    avatar: {
        src: '/img/avatar.png',
        alt: 'Peter Parker',
        loading: 'lazy',
    } as any
}

const userUiConfig = {
    name: 'hidden md:block',
    description: 'hidden md:block'
}
</script>
<template>
    <UDropdownMenu v-slot="open" :items="menu" :modal="false" :content="{ align: 'start' }">
        <UUser :name="user.name" :description="user.description" :avatar="user.avatar" :class="[open]"
            :ui="userUiConfig" />
    </UDropdownMenu>
</template>