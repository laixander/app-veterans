<script setup lang="ts">
// Clouds with different sizes, speeds, vertical positions, and opacity for depth
const clouds = [
    // { id: 1, top: '8%', scale: 1.4, duration: 60, delay: 0, opacity: 0.18 },
    // { id: 2, top: '20%', scale: 0.8, duration: 90, delay: -30, opacity: 0.10 },
    // { id: 3, top: '5%', scale: 1.0, duration: 75, delay: -50, opacity: 0.14 },
    // { id: 4, top: '35%', scale: 0.6, duration: 110, delay: -20, opacity: 0.08 },
    // { id: 5, top: '15%', scale: 1.2, duration: 85, delay: -65, opacity: 0.12 },
    // { id: 6, top: '28%', scale: 0.9, duration: 95, delay: -10, opacity: 0.09 },

    { id: 1, top: '8%', scale: 1.4, duration: 60, delay: 0, opacity: 0.50 },
    { id: 2, top: '20%', scale: 0.8, duration: 90, delay: -30, opacity: 0.50 },
    { id: 3, top: '5%', scale: 1.0, duration: 75, delay: -50, opacity: 0.50 },
    { id: 4, top: '35%', scale: 0.6, duration: 110, delay: -20, opacity: 0.50 },
    { id: 5, top: '15%', scale: 1.2, duration: 85, delay: -65, opacity: 0.50 },
    { id: 6, top: '28%', scale: 0.9, duration: 95, delay: -10, opacity: 0.50 },
]
</script>

<template>
    <div class="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">

        <svg v-for="cloud in clouds" :key="cloud.id" :style="{
            position: 'absolute',
            top: cloud.top,
            left: '0',
            width: `${220 * cloud.scale}px`,
            opacity: cloud.opacity,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
        }" class="cloud-drift" viewBox="0 0 435 273" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
            <path
                d="M209.5 0C257.268 0 299.304 24.5371 323.694 61.6943C327.566 61.2367 331.505 61 335.5 61C390.452 61 435 105.548 435 160.5C435 215.452 390.452 260 335.5 260C318.372 260 302.256 255.672 288.184 248.051C265.945 263.766 238.801 273 209.5 273C176.16 273 145.614 261.045 121.909 241.191C108.965 252.881 91.8145 260 73 260C32.6832 260 0 227.317 0 187C0 146.683 32.6832 114 73 114C73.6154 114 74.2291 114.007 74.8408 114.022C85.5591 49.3304 141.769 0 209.5 0Z"
                fill="url(#paint0_linear_2098_12925)" />
            <defs>
                <linearGradient id="paint0_linear_2098_12925" x1="217.5" y1="64.5" x2="217.5" y2="273"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#E7FBFF" />
                    <stop offset="0.6" stop-color="#ADE9FF" />
                    <stop offset="1" stop-color="#82DCFF" />
                </linearGradient>
            </defs>
        </svg>
    </div>
</template>

<style scoped>
.cloud-drift {
    animation-name: cloud-move;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
}

@keyframes cloud-move {
    from {
        transform: translateX(-280px);
    }

    to {
        transform: translateX(110vw);
    }
}
</style>
