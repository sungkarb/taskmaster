/**
 * A request to create new task
 * 
 * @param {string} taskTitle 
 * @param {string} taskDescription 
 * @param {int} projectId 
 * @param {string} deadline 
 */
const NewTaskRequest = function(taskTitle, taskDescription, projectId, deadline){
    this.taskTitle = taskTitle;
    this.taskDescription = taskDescription;
    this.projectId = projectId;
    this.deadline = deadline;
}

export default NewTaskRequest;
