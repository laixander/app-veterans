<script setup lang="ts">
const items = [
    { label: 'Timestamp', value: 'Apr 05, 2026, 01:13 PM', icon: 'i-lucide-calendar' },
    { label: 'Type', value: 'warning', color: 'yellow', icon: 'i-lucide-info' },
    { label: 'Actor', value: 'Admin', icon: 'i-lucide-user' },
    { label: 'Loading Item', loading: true }
]

const loading = ref(false)
const toggleLoading = () => {
    loading.value = !loading.value
}
</script>

<template>
    <ContentPanel title="DetailsList Test">
        <div class="space-y-12 max-w-lg">
            <section>
                <UserProfileHeader 
                    name="John Doe" 
                    title="Software Engineer" 
                    status="Active" 
                    status-color="success"
                    avatar="https://i.pravatar.cc/150?u=john-doe"
                />
            </section>
            <section>
                <h2 class="text-sm font-medium text-muted mb-4 uppercase tracking-wider">Scenario 1: Basic Usage</h2>
                <DetailsList :items="items" />
            </section>

            <section>
                <h2 class="text-sm font-medium text-muted mb-4 uppercase tracking-wider">Scenario 2: List with Title
                </h2>
                <DetailsList title="Log Information" :items="items" />
            </section>

            <section>
                <h2 class="text-sm font-medium text-muted mb-4 uppercase tracking-wider">Scenario 3: Global Loading</h2>
                <UButton @click="toggleLoading" class="mb-4">Toggle Loading</UButton>
                <DetailsList title="Account Data" :items="[]" :loading="loading" />
            </section>

            <section>
                <h2 class="text-sm font-medium text-muted mb-4 uppercase tracking-wider">Scenario 4: Custom Slots</h2>
                <DetailsList title="Advanced Rendering" :items="items">
                    <template #type="{ item }">
                        <UBadge color="warning" variant="subtle" size="sm" class="capitalize">{{ item.value }}</UBadge>
                    </template>
                </DetailsList>
            </section>
        </div>
    </ContentPanel>
</template>
