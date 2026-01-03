<template>
  <div class="stats">
    <p>Total: {{ totalTasks }}</p>
    <p>Completed: {{ completedCount }}</p>
    <p>Pending: {{ pendingCount }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTaskStore } from '../stores/tasks'

const taskStore = useTaskStore()

const totalTasks = computed(() => taskStore.tasks.length)
const completedCount = computed(() => taskStore.completedTasks.length)
const pendingCount = computed(() => taskStore.pendingTasks.length)
</script>

<style scoped>
.stats {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 8px;
}
</style>
