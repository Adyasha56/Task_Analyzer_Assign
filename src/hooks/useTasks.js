import { useState, useCallback, useEffect } from 'react';
import { calculateTaskScore, sortTasksByScore } from '../utils/taskScoring';

const STORAGE_KEY = 'smart-task-analyzer-tasks';

export const useTasks = () => {
  // Initialize state from localStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      return [];
    }
  });

  // Save to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }, [tasks]);

  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id ? { ...task, ...updates } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleComplete = useCallback((id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const clearAllTasks = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all tasks?')) {
      setTasks([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  // Get tasks with calculated scores
  const getTasksWithScores = useCallback(() => {
    return tasks.map(task => ({
      ...task,
      score: calculateTaskScore(task)
    }));
  }, [tasks]);

  // Get sorted tasks
  const getSortedTasks = useCallback(() => {
    const tasksWithScores = getTasksWithScores();
    return sortTasksByScore(tasksWithScores);
  }, [getTasksWithScores]);

  // Get statistics
  const getStats = useCallback(() => {
    const tasksWithScores = getTasksWithScores();
    return {
      total: tasks.length,
      active: tasks.filter(t => !t.completed).length,
      completed: tasks.filter(t => t.completed).length,
      highPriority: tasksWithScores.filter(t => !t.completed && t.score >= 70).length
    };
  }, [tasks, getTasksWithScores]);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    clearAllTasks,
    getTasksWithScores,
    getSortedTasks,
    getStats
  };
};