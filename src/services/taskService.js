import { mockTasks } from '../data/mockData';

const STORAGE_KEY = 'kanban-tasks';

const loadTasks = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [...mockTasks];

let tasks = loadTasks();

const saveTasks = (data) => {
  tasks = data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const taskService = {

  getTasks: (user) => {
    if (!user) return [];
    const currentTasks = loadTasks();

    return currentTasks.filter(task => task.ownerEmail === user.email);
  },

  getTasksByUser: (email) => {
    const currentTasks = loadTasks();
    return currentTasks.filter(task => task.ownerEmail === email);
  },

  createTask: (task, user) => {
    const currentTasks = loadTasks();
    const newTask = {
      ...task,
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      ownerEmail: user.email,
      ownerName: user.name
    };

    saveTasks([...currentTasks, newTask]);

    return newTask;
  },

  updateTask: (updatedTask, user) => {
    const currentTasks = loadTasks();
    const existing = currentTasks.find(task => task.id === updatedTask.id);
    if (!existing) return null;
    if (user.role !== 'admin' && existing.ownerEmail !== user.email) {
      return null;
    }

    const updatedList = currentTasks.map(task =>
      task.id === updatedTask.id
        ? { ...updatedTask, ownerEmail: existing.ownerEmail, ownerName: existing.ownerName }
        : task
    );

    saveTasks(updatedList);

    return updatedTask;
  },

  deleteTask: (id, user) => {
    const currentTasks = loadTasks();
    const existing = currentTasks.find(task => task.id === id);
    if (!existing) return false;
    if (user.role !== 'admin' && existing.ownerEmail !== user.email) {
      return false;
    }

    saveTasks(currentTasks.filter(task => task.id !== id));
    return true;
  },

  deleteTasksByUser: (email) => {
    const currentTasks = loadTasks();
    saveTasks(currentTasks.filter(task => task.ownerEmail !== email));
  },

  updateOwnerContact: (oldEmail, newEmail, newName) => {
    const currentTasks = loadTasks();
    const updatedTasks = currentTasks.map(task => {
      if (task.ownerEmail === oldEmail) {
        return {
          ...task,
          ownerEmail: newEmail,
          ownerName: newName
        };
      }
      return task;
    });
    saveTasks(updatedTasks);
  },

  updateOwnerName: (email, newName) => {
    const currentTasks = loadTasks();
    const updatedTasks = currentTasks.map(task => {
      if (task.ownerEmail === email) {
        return {
          ...task,
          ownerName: newName
        };
      }
      return task;
    });
    saveTasks(updatedTasks);
  }

};