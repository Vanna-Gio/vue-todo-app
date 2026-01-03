<script setup>
import AddTask from './components/AddTask.vue'
import TaskList from './components/TaskList.vue'
import TaskStats from './components/TaskStats.vue'
</script>

<template>
  <div class="app">
    <h1>My Task Manager</h1>
    <AddTask/>
    <TaskList/>
    <TaskStats/>
  </div>
</template>

<style scoped>
  .app{
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
  }

</style>
