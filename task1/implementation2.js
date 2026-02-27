function TaskManager() {
    this.tasks = [];

    this.addTask = function (task) {
        this.tasks.push(task);
        console.log("Task added:", task);
    };

    this.removeTask = function (index) {
        if (index >= 0 && index < this.tasks.length) {
            const removedTask = this.tasks.splice(index, 1);
            console.log("Task removed:", removedTask[0]);
        } else {
            console.log("Invalid task index");
        }
    };

    this.listTasks = function () {
        console.log("Tasks list:");
        for (let i = 0; i < this.tasks.length; i++) {
            console.log(i + 1 + ": " + this.tasks[i]);
        }
    };
}

const myTaskManager = new TaskManager();
myTaskManager.addTask("Buy groceries");
myTaskManager.addTask("Clean room");
myTaskManager.listTasks();
myTaskManager.removeTask(0);
myTaskManager.listTasks();