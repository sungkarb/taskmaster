import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";
import TaskModel from "../../Models/TaskModel.js";
import ProjectModel from "../../Models/ProjectModel.js";
import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";

const REDIRECT_TIMEOUT = 5000;

// Create popup windows and overlay
const removeSuccessPopup = new SuccessPopup().setPopupHeaderText("Deletion Successful")
                                            .setPopupMessage("Task was successfully deleted. Please navigate from this page to see results.")
                                            .setPopupBtnText("Continue")
                                            .setBtnEventHandler((e) => {
                                                closePopup(removeSuccessPopup, overlay);
                                                window.location.href = "http://localhost:5500/Views/html/taskview.html";
                                            });

const failPopup = new FailPopup().setPopupHeaderText("Deletion Failed")
                                    .setPopupMessage("Task was not deleted. Please try again")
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
        .appendChild(removeSuccessPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(failPopup.getPopupDom()); 
        
document.getElementsByTagName("body")[0]
        .appendChild(overlay.getOverlayDom());


// Get id out of the query
const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const taskId = parseInt(params.get("id"));

// Fetch task information
const localStorageController = new LocalStorageController();
const localTaskController = new LocalTaskController(localStorageController.getToken());
const localProjectController = new LocalProjectController(localStorageController.getToken());
const taskOperationResult = await localTaskController.getUserTask(taskId);
const taskModel = TaskModel.deserealizeObject(taskOperationResult.data);

// Fill information in DOM
const taskDescriptionDom = document.getElementById("task-description");
const taskTitleDom = document.getElementById("task-title");
const taskDeadlineDom = document.getElementById("task-deadline");
const taskProjectDom = document.getElementById("task-project");

taskTitleDom.textContent = taskModel.taskTitle;
taskDescriptionDom.textContent = taskModel.taskDescription === null ? "" : taskModel.taskDescription;
taskDeadlineDom.textContent = taskModel.deadline.toDateString();

if (taskModel.projectId){
    const projectId = taskModel.projectId;
    const projectOperationResult = await localProjectController.getUserProject(projectId);
    const projectModel = ProjectModel.deserealizeObject(projectOperationResult.data);
    taskProjectDom.textContent = projectModel.projectName;
}
else {
    taskProjectDom.textContent = "No Project Assigned";
}

// Redirect user to edit task page
const editBtnDom = document.getElementById("edit-btn");
editBtnDom.addEventListener("click", (e) => {
    window.location.href = `http://localhost:5500/Views/html/edittask.html?id=${taskModel.id}`;
});

// Delete task from the system on button click
const removeBtnDom = document.getElementById("remove-btn");
removeBtnDom.addEventListener("click", async (e) => {
    const operationResult = await localTaskController.removeTask(taskModel.id);
    if (operationResult.success){
        openPopup(removeSuccessPopup, overlay);

        setTimeout(() => {
            // Redirect user after timeout
            closePopup(removeSuccessPopup, overlay);
            window.location.href = "http://localhost:5500/Views/html/taskview.html";
        }, REDIRECT_TIMEOUT);
    }
    else {
        openPopup(failPopup, overlay);
    }
});
