<template>
  <div class="task-list">
    <div v-if="taskStore.pendingTasks.length > 0">
      <h3>Pending Tasks ({{ taskStore.pendingTasks.length }})</h3>
      <div v-for="task in taskStore.pendingTasks" :key="task.id" class="task-item">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="taskStore.toggleTask(task.id)"
        />
        <span>{{ task.text }}</span>
        <button @click="taskStore.deleteTask(task.id)">Delete</button>
      </div>
    </div>

    <div v-if="taskStore.completedTasks.length > 0">
      <h3>Completed ({{ taskStore.completedTasks.length }})</h3>
      <div v-for="task in taskStore.completedTasks" :key="task.id" class="task-item completed">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="taskStore.toggleTask(task.id)"
        />
        <span>{{ task.text }}</span>
        <button @click="taskStore.deleteTask(task.id)">Delete</button>
      </div>
    </div>

    <p v-if="taskStore.tasks.length === 0">No tasks yet. Add one above!</p>
  </div>
</template>

<script setup>
import { useTaskStore } from '../stores/tasks'
const taskStore = useTaskStore()
</script>

<style scoped>
.task-list {
  margin: 20px 0;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid #eee;
  margin: 5px 0;
  border-radius: 4px;
}

.task-item.completed span {
  text-decoration: line-through;
  color: #888;
}

button {
  margin-left: auto;
  padding: 5px 10px;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
