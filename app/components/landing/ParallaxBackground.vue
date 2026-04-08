<script setup lang="ts">
const props = withDefaults(defineProps<{
    src?: string
    speed?: number
    opacity?: number
}>(), {
    src: '/img/hero-background.svg',
    speed: 0.4,
    opacity: 0.3
})

const el = ref<HTMLElement | null>(null)
const offset = ref(0)

function onScroll() {
    if (!el.value) return
    const rect = el.value.parentElement?.getBoundingClientRect()
    if (!rect) return
    offset.value = -rect.top * props.speed
}

onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
})
</script>

<template>
    <div
        ref="el"
        class="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
        aria-hidden="true"
    >
        <NuxtImg
            :src="src"
            alt=""
            class="absolute -bottom-6 left-0 w-full h-[130%] object-contain object-bottom will-change-transform"
            :style="{
                opacity,
                transform: `translateY(${offset}px)`
            }"
        />
    </div>
</template>
