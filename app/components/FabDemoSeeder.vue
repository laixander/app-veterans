<script setup lang="ts">
const { actions } = useDemoSeeder()

const fabRef = useTemplateRef<HTMLElement>('fab')
const isDragging = ref(false)
const position = ref({ x: 24, y: 24 })
const dragStart = ref({ x: 0, y: 0 })
const startPos = ref({ x: 0, y: 0 })
const pointerId = ref<number | null>(null)

function onPointerDown(e: PointerEvent) {
    dragStart.value = { x: e.clientX, y: e.clientY }
    startPos.value = { ...position.value }
    pointerId.value = e.pointerId
}

function onPointerMove(e: PointerEvent) {
    if (pointerId.value === null) return

    const dx = dragStart.value.x - e.clientX
    const dy = dragStart.value.y - e.clientY

    // Only start dragging after moving past threshold
    if (!isDragging.value) {
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return
        isDragging.value = true
        fabRef.value?.setPointerCapture(e.pointerId)
    }

    const el = fabRef.value
    if (!el) return

    const maxX = window.innerWidth - el.offsetWidth
    const maxY = window.innerHeight - el.offsetHeight

    position.value = {
        x: Math.max(0, Math.min(maxX, startPos.value.x + dx)),
        y: Math.max(0, Math.min(maxY, startPos.value.y + dy)),
    }
}

function onPointerUp(e: PointerEvent) {
    if (isDragging.value) {
        fabRef.value?.releasePointerCapture(e.pointerId)
    }
    isDragging.value = false
    pointerId.value = null
}
</script>

<template>
    <div ref="fab" class="fixed z-50 select-none" :class="isDragging ? 'cursor-move' : ''"
        :style="{ right: `${position.x}px`, bottom: `${position.y}px` }" @pointerdown.prevent="onPointerDown"
        @pointermove="onPointerMove" @pointerup="onPointerUp">
        <UDropdownMenu :items="actions" :content="{ align: 'end', side: 'top' }">
            <UButton icon="i-lucide-database" size="xl" color="primary"
                class="rounded-full! shadow-lg hover:shadow-xl transition-shadow"
                :class="{ 'pointer-events-none': isDragging }" />
        </UDropdownMenu>
    </div>
</template>