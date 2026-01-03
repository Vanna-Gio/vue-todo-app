import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTaskStore = defineStore('tasks', () => {
  // State
  const tasks = ref([
    { id: 1, text: 'Learn Vue basics', completed: true },
    { id: 2, text: 'Build first project', completed: false },
    { id: 3, text: 'Learn Pinia state', completed: false }
  ])

  // Actions (methods)
  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }
    tasks.value.push(newTask)
    saveToLocalStorage()
  }

  const toggleTask = (taskId) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.completed = !task.completed
      saveToLocalStorage()
    }
  }

  const deleteTask = (taskId) => {
    tasks.value = tasks.value.filter(t => t.id !== taskId)
    saveToLocalStorage()
  }

  // Getters (computed)
  const completedTasks = computed(() => {
    return tasks.value.filter(t => t.completed)
  })

  const pendingTasks = computed(() => {
    return tasks.value.filter(t => !t.completed)
  })

  // Local Storage
  const saveToLocalStorage = () => {
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }

  const loadFromLocalStorage = () => {
    const saved = localStorage.getItem('tasks')
    if (saved) {
      tasks.value = JSON.parse(saved)
    }
  }

  // Initialize
  loadFromLocalStorage()

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    completedTasks,
    pendingTasks
  }
})
