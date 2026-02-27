const taskManagerModule = (function () {
  const tasks = [];

  function addTask(task) {
    tasks.push(task);
    console.log("Task added:", task);
  }

  function removeTask(index) {
    if (index >= 0 && index < tasks.length) {
      const removedTask = tasks.splice(index, 1);
      console.log("Task removed:", removedTask[0]);
    } else {
      console.log("Invalid task index");
    }
  }

  function listTasks() {
    console.log("Task list:");
    for (let i = 0; i < tasks.length; i++) {
      console.log(i + ":", tasks[i]);
    }
  }

  return {
    addTask: addTask,
    removeTask: removeTask,
    listTasks: listTasks
  };
})();

taskManagerModule.addTask("Read a book");
taskManagerModule.addTask("Exercise");
taskManagerModule.listTasks();
taskManagerModule.removeTask(0);
taskManagerModule.listTasks();