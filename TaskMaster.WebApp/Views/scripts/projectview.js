import DropDownItem from "./ui/DropDowns/DropDownItem.js";
import ProjectViewRow from "./ui/ProjectView.js";
import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";
import LocalProjectStatusController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectStatusApiController.js"
import TaskModel from "../../Models/TaskModel.js";
import ProjectModel from "../../Models/ProjectModel.js";
import ProjectStatusModel from "../../Models/ProjectStatusModel.js";
import StatusDropDown from "./ui/DropDowns/StatusDropDown.js";

// Fetch all tasks and projects first
const localStorageController = new LocalStorageController();
const localTaskController = new LocalTaskController(localStorageController.getToken());
const localProjectController = new LocalProjectController(localStorageController.getToken());
const localProjectStatusController = new LocalProjectStatusController();

// Start fetching resources in parallel
const [taskOperationPromise, projectOperationPromise, projectStatusOperationPromise] = [localTaskController.getUserTasks(), localProjectController.getUserProjects(), localProjectStatusController.getAllProjectStatuses()];
const [taskOperationResult, projectOperationResult, projectStatusOperationResult] = [await taskOperationPromise, await projectOperationPromise, await projectStatusOperationPromise];

const taskDictionary = TaskModel.createDictionary(taskOperationResult.data);
const projectDictionary = ProjectModel.createDictionary(projectOperationResult.data);
const projectStatusDictionary = ProjectStatusModel.createDictionary(projectStatusOperationResult.data);

// Create a snapshot of all project statuses in the beginning
const projectModelSnapshot = [];
for (let projectModel of projectDictionary.values()){
    projectModelSnapshot.push([projectModel.id, projectModel.projectStatusId]);
}

// Create all project rows and fill up the table
const projectStatusItemArray = [];
for (let projectStatusModel of projectStatusDictionary.values()){
    projectStatusItemArray.push(new DropDownItem(projectStatusModel.id, projectStatusModel.statusName));
}

const projecTableDom = document.getElementById("project-table");
const projectTableRows = [];
for (let projectModel of projectDictionary.values()){
    // Create a line separator between each row
    const separatorDom = document.createElement("div");
    separatorDom.classList.add("line-separator");
    projecTableDom.appendChild(separatorDom);

    const projectViewRow = new ProjectViewRow(projectModel, projectStatusItemArray);
    projectTableRows.push(projectViewRow);
    projecTableDom.appendChild(projectViewRow.getProjectViewDom());
    projectViewRow.createDropDown();
}

// Compute number of tasks for each project
for (let projectViewRow of projectTableRows){
    const projectModel = projectViewRow.getProjectModel();
    let count = 0;
    for (let taskModel of taskDictionary.values()){
        if (taskModel.projectId && taskModel.projectId === projectModel.id){
            count += 1;
        }
    }

    projectViewRow.setTaskCount(count);
}

// On window exit, check which projects were updated and make api requests
window.addEventListener("unload", async (e) => {
    for (let i = 0; i < projectModelSnapshot.length; i++){
        const [projectId, oldProjectStatusId] = projectModelSnapshot[i];
        const projectModel = projectDictionary.get(projectId);
        const projectViewRow = projectTableRows[i];
        const newProjectStatusId = projectViewRow.getDropDown().getUserChoiceId();

        // Check that user selected option and new option is different from old one
        if (newProjectStatusId !== null && oldProjectStatusId !== newProjectStatusId){
            projectModel.projectStatusId = newProjectStatusId;
            localStorageController.saveProjectUpdateRequest(projectModel);
        }
    }
});
