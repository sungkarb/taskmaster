import ProjectModel from "../../../Models/ProjectModel.js";
import TaskModel from "../../../Models/TaskModel.js";
import UserModel from "../../../Models/UserModel.js";

const LocalStorageController = function(){
    const LOCAL_TOKEN_KEY = "token";
    const LOCAL_PROJECT_UPDATES_KEY = "projectupdates";
    const LOCAL_TASK_UPDATES_KEY = "taskupdates";
    const LOCAL_USER_KEY = "user";

    /**
     * Saves token inside browser cache
     * 
     * @param {string} token - autentication token 
     */
    this.saveToken = (token) => {
        sessionStorage.setItem(LOCAL_TOKEN_KEY, token);
    };

    /**
     * Gets autentification token of the user
     * 
     * @returns autentification token or null
     */
    this.getToken = () => {
        return sessionStorage.getItem(LOCAL_TOKEN_KEY);
    };

    /**
     * Remove token out of local storage
     */
    this.removeToken = () => {
        sessionStorage.removeItem(LOCAL_TOKEN_KEY);
    }

    this.getTokenKeyName = () => {
        return LOCAL_TOKEN_KEY;
    }

    /**
     * Returns all pending project update requests
     * 
     * @returns {ProjectModel[]} project update requests or null if not yet set
     */
    this.getProjectUpdateRequests = () => {
        const arrayString = sessionStorage.getItem(LOCAL_PROJECT_UPDATES_KEY);
        if (!arrayString){
            return null;
        }

        // Deserealize all objects one by one
        const result = JSON.parse(arrayString);
        for (let i = 0; i < result.length; i++){
            result[i] = ProjectModel.deserealizeObject(result[i]);
        }

        return result;
    }

    /**
     * Saves this project update request in a local storage
     * 
     * @param {ProjectModel} projectModel
     */
    this.saveProjectUpdateRequest = (projectModel) => {
        const projectUpdateRequests = sessionStorage.getItem(LOCAL_PROJECT_UPDATES_KEY) ?
                                        this.getProjectUpdateRequests() :
                                        [];
        
        
        projectUpdateRequests.push(projectModel);
        sessionStorage.setItem(LOCAL_PROJECT_UPDATES_KEY, JSON.stringify(projectUpdateRequests));
    }

    /**
     * Clears all project update requests
     */
    this.clearProjectUpdateRequests = () => {
        sessionStorage.removeItem(LOCAL_PROJECT_UPDATES_KEY);
    }

    /*** Task update requests management ***/

    /**
     * Gets all task updates requests in cache
     * 
     * @returns {TaskModel[]}
     */
    this.getTaskUpdateRequests = () => {
        const arrayString = sessionStorage.getItem(LOCAL_TASK_UPDATES_KEY);
        if (!arrayString){
            return null;
        }

        // Deserealize all objects one by one
        const result = JSON.parse(arrayString);
        for (let i = 0; i < result.length; i++){
            result[i] = TaskModel.deserealizeObject(result[i]);
        }

        return result;
    }

    /**
     * Save task update request in cache
     * 
     * @param {TaskModel} taskModel 
     */
    this.saveTaskUpdateRequest = (taskModel) => {
        const taskUpdateRequests = sessionStorage.getItem(LOCAL_TASK_UPDATES_KEY) ?
                                    this.getTaskUpdateRequests() :
                                    [];
        
        taskUpdateRequests.push(taskModel);
        sessionStorage.setItem(LOCAL_TASK_UPDATES_KEY, JSON.stringify(taskUpdateRequests));
    };

    /**
     * Cleares all task update requests from cache
     */
    this.clearTaskUpdateRequests = () => {
        sessionStorage.removeItem(LOCAL_TASK_UPDATES_KEY);
    }

    /**
     * Saves user information in browser cache
     * 
     * @param {UserModel} userModel 
     */
    this.saveUser = (userModel) => {
        sessionStorage.setItem(LOCAL_USER_KEY, JSON.stringify(userModel));
    }

    /**
     * Gets user information from browser cache
     * 
     * @returns {UserModel} - user information
     */
    this.getUser = () => {
        let result = sessionStorage.getItem(LOCAL_USER_KEY);
        if (result === null)
            return null;
        else
            return UserModel.deserealizeObject(JSON.parse(result));
    }

    /**
     * Clears user information from browser cache
     */
    this.clearUser = () => {
        sessionStorage.removeItem(LOCAL_USER_KEY);
    }
}

export default LocalStorageController;
