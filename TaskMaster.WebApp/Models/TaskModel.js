import TimeHelpers from "../Views/scripts/helpers/time.js";

/**
 * Model representing task in a system
 * 
 * @param {int} id 
 * @param {int} projectId 
 * @param {string} taskTitle 
 * @param {string} taskDescription 
 * @param {Date} deadline 
 * @param {bool} completed 
 */
const TaskModel = function(id, projectId, taskTitle, taskDescription, deadline, completed){
    this.id = id;
    this.projectId = projectId;
    this.taskTitle = taskTitle;
    this.taskDescription = taskDescription;
    this.deadline = deadline;
    this.completed = completed;
}

/**
 * Deserealizes object obtained by http request
 * 
 * @param {object} tableRow 
 * @returns {TaskModel} task model parsed from json
 */
TaskModel.deserealizeObject = function(tableRow){
    return new TaskModel(
        tableRow.id,
        tableRow.projectId,
        tableRow.taskTitle,
        tableRow.taskDescription,
        new Date(tableRow.deadline),
        tableRow.completed
    );
}

/**
 * Desearealizes multiple objects and creates a dictionary
 * indexed by id
 * 
 * @param {object[]} objects 
 * @returns {Map<int, TaskModel>}
 */
TaskModel.createDictionary = function(objects){
    const result = new Map();
    for (let i = 0; i < objects.length; i++){
        const taskModel = TaskModel.deserealizeObject(objects[i]);
        result.set(taskModel.id, taskModel);
    }
    return result;
}

/**
 * Gets string representation of task deadline
 * 
 * @param {TaskModel} taskModel - task 
 * @returns {string} deadline valid string representation
 */
TaskModel.getDeadlineStringRepr = function(taskModel){
    const deadline = taskModel.deadline;
    const timeDif = deadline.getTime() - new Date().getTime();
    if (timeDif < 0){
        return "Overdue";
    }
    else if (timeDif < TimeHelpers.computeMilisecondsInDays(1)){
        return "Today";
    }
    else if (timeDif < TimeHelpers.computeMilisecondsInDays(2)){
        return "Tomorrow";
    }
    else {
        return deadline.toDateString();
    }
}

export default TaskModel;
