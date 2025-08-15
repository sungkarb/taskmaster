import HttpStatusCodes from "../../Helpers/HttpStatusCodes.js";
import OperationResult from "../../Helpers/OperationResult.js";
import NewTaskRequest from "../../TDOs/NewTaskRequest.js"

/**
 * Handles retrieval of user tasks
 * 
 * @param {string} token - authentification token 
 */
const LocalTaskController = function(token){
    const TASKS_API_ROUTE_START = "http://localhost:5143/api/tasks";    
    this._token = token;

    /**
     * Fetches all user tasks from the server
     * 
     * @returns {OperationResult} result of the operation
     */
    this.getUserTasks = async function(){
        const response = await fetch(TASKS_API_ROUTE_START + "/getUserTasks", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });
        
        if (response.ok){
            const tasks = await response.json();
            return new OperationResult(true, tasks, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }

    /**
     * Gets information about single task
     * 
     * @param {Number} taskId 
     */
    this.getUserTask = async function (taskId){
        const response = await fetch(TASKS_API_ROUTE_START + `/getUserTask/${taskId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });
        
        if (response.ok){
            const tasks = await response.json();
            return new OperationResult(true, tasks, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }

    /**
     * Gets user tasks by project id
     * 
     * @param {Number} projectId 
     */
    this.getUserTasksByProjectId = async function (projectId) {
        const response = await fetch(TASKS_API_ROUTE_START + `/getUserTasksByProjectId/${projectId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });

        if (response.ok){
            const tasks = await response.json();
            return new OperationResult(true, tasks, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }

    /**
     * Creates new task for the user
     * 
     * @param {string} taskTitle 
     * @param {string} taskDescription 
     * @param {int} projectId
     * @param {string} deadline - UTF8 formatted date
     */
    this.addNewTask = async function(taskTitle, taskDescription, projectId, deadline){
        const newTaskRequest = new NewTaskRequest(taskTitle, taskDescription, projectId, deadline);
        const response = await fetch(TASKS_API_ROUTE_START + "/createNewUserTask", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${this._token}`
            },
            body: JSON.stringify(newTaskRequest)
        });
        
        console.log(response);
        if (response.ok){
            return new OperationResult(true, null, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }

    /**
     * Updates user task information
     * 
     * @param {TaskModel} taskModel 
     */
    this.updateTask = async function(taskModel){
        const response = await fetch(TASKS_API_ROUTE_START + "/updateUserTask", {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${this._token}`
            },
            body: JSON.stringify(taskModel)
        });

        if (response.ok){
            return new OperationResult(true, null, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }

    /**
     * Updates all task projects
     * 
     * @param {TaskModel[]} taskModels 
     */
    this.updateAllTasks = async (taskModels) => {
        // Start all updates and wait for their completion
        const promises = [];
        for (let taskModel of taskModels){
            console.log(taskModel);
            promises.push(this.updateTask(taskModel));
        }

        for (let promise of promises){
            const result = promise.then((result) => result)
                                    .catch((e) => { return new OperationResult(false, null, "Couldn't update all tasks")});
        }

        return new OperationResult(true, null, null);
    }

    /**
     * Removes task from the system
     * 
     * @param {Number} taskId 
     */
    this.removeTask = async (taskId) => {
        const response = await fetch(TASKS_API_ROUTE_START + `/removeUserTask/${taskId}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });

        if (response.ok){
            return new OperationResult(true, null, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Authentification token is not valid");
        }
    }
}

export default LocalTaskController;
