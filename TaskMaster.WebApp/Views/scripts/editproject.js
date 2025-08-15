import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";
import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import ProjectModel from "../../Models/ProjectModel.js";
import TaskModel from "../../Models/TaskModel.js";
import ProjectTaskCheckBox from "./ui/TaskViewCheckBoxes/ProjectTaskCheckBox.js";
import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";

const REDIRECT_TIMEOUT = 5000;

// Create popup windows and overlay
const updateSuccessPopup = new SuccessPopup().setPopupHeaderText("Update Successful")
                                        .setPopupMessage("Project was updated successfully!")
                                        .setPopupBtnText("Continue")
                                        .setBtnEventHandler((e) => {
                                            closePopup(updateSuccessPopup, overlay);
                                        });
const removeSuccessPopup = new SuccessPopup().setPopupHeaderText("Deletion Successful")
                                            .setPopupMessage("Project was successfully deleted. Please navigate from this page to see results.")
                                            .setPopupBtnText("Continue")
                                            .setBtnEventHandler((e) => {
                                                closePopup(removeSuccessPopup, overlay);
                                                window.location.href = "http://localhost:5500/Views/html/projectview.html";
                                            });

const failPopup = new FailPopup().setPopupHeaderText("Update Failed")
                                    .setPopupBtnText("Try Again")
                                    .setBtnEventHandler((e) => {
                                        closePopup(failPopup, overlay);
                                    });

const overlay = new Overlay();

// Helper function to open and close popup window
const openPopup = function(popup, overlay){
    popup.getPopupDom().style.display = "block";
    overlay.getOverlayDom().style.display = "block";
}
const closePopup = function(popup, overlay){
    popup.getPopupDom().style.display = "none";
    overlay.getOverlayDom().style.display = "none";
}

// Append popup windows and overlay
document.getElementsByClassName("wrapper")[0]
        .appendChild(updateSuccessPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(removeSuccessPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(failPopup.getPopupDom());    


document.getElementsByTagName("body")[0]
        .appendChild(overlay.getOverlayDom());

// Get id out of the query
const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const projectId = parseInt(params.get("id"));

// Get project and tasks
const localStorageController = new LocalStorageController();
const localProjectController = new LocalProjectController(localStorageController.getToken());
const localTaskController = new LocalTaskController(localStorageController.getToken());

const [projectOperationPromise, taskOperationPromise] = [localProjectController.getUserProject(projectId), localTaskController.getUserTasksByProjectId(projectId)];
const [projectOperationResult, taskOperationResult] = [await projectOperationPromise, await taskOperationPromise];

// Put project name into the form
const projectModel = ProjectModel.deserealizeObject(projectOperationResult.data);
const formProjectNameInput = document.getElementById("form-projectname-input");
formProjectNameInput.value = projectModel.projectName;

// Make a snapshot of all tasks
const taskDictionary = TaskModel.createDictionary(taskOperationResult.data);
const taskSnapshot = [];
for (let taskModel of taskDictionary.values()){
    taskSnapshot.push([taskModel.id, taskModel.completed]);
}

// Add all tasks to dom
const taskListDom = document.getElementsByClassName("task-list")[0];
for (let taskModel of taskDictionary.values()){
    const projectTaskCheckBox = new ProjectTaskCheckBox(taskModel).setTaskTitle(taskModel.taskTitle)
                                                        .setSubtitle(taskModel.deadline.toDateString());
    
    taskListDom.appendChild(projectTaskCheckBox.getCheckBoxDom());                                            
}


// Update project information on save changes
const editBtnDom = document.getElementById("form-savebtn");
editBtnDom.addEventListener("click", async (e) => {
    // Check that project name is not empty
    if (formProjectNameInput.value === ""){
        openPopup(failPopup, overlay);
        failPopup.setPopupHeaderText("Update Failed");
        failPopup.setPopupMessage("Please fill in new project name");
    }
    // Don't do changes since name hasn't changed
    else if (formProjectNameInput.value === projectModel.projectName){
        openPopup(updateSuccessPopup, overlay);
    }
    // Make a call to database
    else {
        projectModel.projectName = formProjectNameInput.value;
        const operationResult = await localProjectController.updateProject(projectModel);
        if (operationResult.success){
            openPopup(updateSuccessPopup, overlay);
        }
        else {
            openPopup(failPopup, overlay);
            failPopup.setPopupHeaderText("Update Failed");
            failPopup.setPopupMessage("Project update wasn't successful. Please try again");
        }
    }
});

// Delete project on button
const deleteBtn = document.getElementById("form-deletebtn");
deleteBtn.addEventListener("click", async (e) => {
    // Make a call to database
    const operationResult = await localProjectController.removeUserProject(projectModel.id);
    if (operationResult.success){
        // Make all tasks reference null for project id
        for (let taskModel of taskDictionary.values()){
            taskModel.projectId = null;
        }

        openPopup(removeSuccessPopup, overlay);

        // Make user go to this page automatically
        setTimeout(() => {
            closePopup(removeSuccessPopup, overlay);
            window.location.href = "http://localhost:5500/Views/html/projectview.html";
        }, REDIRECT_TIMEOUT);
    }
    else {
        openPopup(failPopup, overlay);
        failPopup.setPopupHeaderText("Removal Failed");
        failPopup.setPopupMessage("Project wasn't removed. Please try again");
    }
});

// Update pending tasks when exiting page
window.addEventListener("unload", (e) => {
    for (let [taskId, oldTaskComplete] of taskSnapshot){
        const taskModel = taskDictionary.get(taskId);
        const newTaskComplete = taskModel.completed;

        // Add this task if update is done
        if (oldTaskComplete !== newTaskComplete){
            localStorageController.saveTaskUpdateRequest(taskModel);
        }
    }
});
