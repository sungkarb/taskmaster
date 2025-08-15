import HttpStatusCodes from "../../Helpers/HttpStatusCodes.js";
import OperationResult from "../../Helpers/OperationResult.js";
import ProjectModel from "../../../Models/ProjectModel.js";
import NewProjectRequest from "../../TDOs/NewProjectRequest.js";

/**
 * Handles retrieval of user projects
 * 
 * @param {string} token - authentification token 
 */
const LocalProjectController = function(token)
{
    const PROJECT_API_ROUTE_START = "http://localhost:5143/api/projects";
    this._token = token;

    /**
     * Gets all user projects
     * 
     * @returns {OperationResult} result of the operation 
     */
    this.getUserProjects = async function(){
        const response = await fetch(PROJECT_API_ROUTE_START + "/getUserProjects", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });

        if (response.ok){
            const projects = await response.json();
            return new OperationResult(true, projects, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Invalid authentification token");
        }
    }

    /**
     * Gets user project in the system
     * 
     * @param {Number} projectId - id of the project
     */
    this.getUserProject = async function(projectId){
        const response = await fetch(PROJECT_API_ROUTE_START + `/getUserProject/${projectId}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${this._token}`
            }
        });

        console.log(response);

        if (response.ok){
            const project = await response.json();
            return new OperationResult(true, project, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Invalid authentification token");
        }
    }

    /**
     * Creates new project in a system
     * 
     * @param {string} projectName 
     * @param {Number} projectStatusId 
     */
    this.addNewProject = async function(projectName, projectStatusId)
    {
        const response = await fetch(PROJECT_API_ROUTE_START + "/createNewUserProject", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${this._token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(new NewProjectRequest(projectName, projectStatusId))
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
     * Updates project in the system
     * 
     * @param {ProjectModel} projectModel
     * @returns operation result
     */
    this.updateProject = async function(projectModel) {
        console.log("Making a request");
        const response = await fetch(PROJECT_API_ROUTE_START + "/updateUserProject", {
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${this._token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(projectModel)
        });

        if (response.ok){
            return new OperationResult(true, null, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Invalid authentification token");
        }
    }

    /**
     * Updates all projects in the array to the server
     * 
     * @param {ProjectModel[]} projectModels 
     */
    this.updateAllProjects = async function (projectModels) {
        const promises = [];
        for (let projectModel of projectModels){
            // Start update request one by one
            promises.push(this.updateProject(projectModel));
        }

        for (let promise of promises){
            const result = promise.then((result) => result)
                                    .catch((e) => new OperationResult(false, null, "Updates failed"));
        }

        return new OperationResult(true, null, null);
    }

    /**
     * Deletes project from system
     * 
     * @param {int} projectId - id of the project to delete
     */
    this.removeUserProject = async function (projectId) {
        const response = await fetch(PROJECT_API_ROUTE_START + `/removeUserProject/${projectId}`, {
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
            return new OperationResult(false, null, "Invalid authentification token");
        }
    }
}

export default LocalProjectController;
