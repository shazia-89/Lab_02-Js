const taskManager = {
    tasks: [],

    addTask: function (task) {
        this.tasks.push(task);
        console.log("Task added:", task);
    },

    removeTask: function (index) {
        if (index >= 0 && index < this.tasks.length) {
            const removedTask = this.tasks.splice(index, 1);
            console.log("Task removed:", removedTask[0]);
        } else {
            console.log("Invalid task index");
        }
    },

    ListTasks: function () {
        console.log("Tasks list:");
        for (let i = 0; i < this.tasks.length; i++) {
            console.log(i + 1 + ". " + this.tasks[i]);
        }
    }
};

taskManager.addTask("Study JavaScript");
taskManager.addTask("Do homework");
taskManager.ListTasks();
taskManager.removeTask(0);
taskManager.ListTasks();
