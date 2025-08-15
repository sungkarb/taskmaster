import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";
import InputDropDown from "./ui/DropDowns/InputDropDown.js";
import DropDownItem from "./ui/DropDowns/DropDownItem.js";
import ProjectModel from "../../Models/ProjectModel.js";
import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";

// Attach success, fail popups and overlay
const successPopup = new SuccessPopup().setPopupHeaderText("Task Added Successfully!")
                                        .setPopupMessage("Your new task has been added")
                                        .setPopupBtnText("Close");

const failPopup = new FailPopup().setPopupHeaderText("Failed to Add Task")
                                    .setPopupMessage("There was an error while adding your task. Please try again")
                                    .setPopupBtnText("Try again");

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

// Add functionality to close popup
successPopup.setBtnEventHandler((e) => {
    closePopup(successPopup, overlay);
});

failPopup.setBtnEventHandler((e) => {
    closePopup(failPopup, overlay);
})

// Append popup windows and overlay
document.getElementsByClassName("wrapper")[0]
        .appendChild(successPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(failPopup.getPopupDom());    


document.getElementsByTagName("body")[0]
        .appendChild(overlay.getOverlayDom());


// Setup controllers and get user project information
const localStorageController = new LocalStorageController();
const localTaskController = new LocalTaskController(localStorageController.getToken());
const localProjectController = new LocalProjectController(localStorageController.getToken());

const projectOperationResult = await localProjectController.getUserProjects();
const projectDictionary = ProjectModel.createDictionary(projectOperationResult.data);

// Create project drop down data and create drop down
const projectDropDownData = [];
for (let [projectId, projectModel] of projectDictionary){
    projectDropDownData.push(new DropDownItem(projectId, projectModel.projectName));;
}
projectDropDownData.push(new DropDownItem(-1, "No Project"));

const dropdownWrapper = document.getElementById("form-task-project-selector-wrapper");
const inputBox = document.getElementById("form-task-project-selector");
const inputIcon = document.getElementById("form-task-project-selector-icon");
const projectDropDown = new InputDropDown(inputBox, projectDropDownData, inputIcon);
dropdownWrapper.appendChild(projectDropDown.getDropDownDom());

// Get all form inputs
const formTaskTitleInput = document.getElementById("form-task-title");
const formTaskDescriptionInput = document.getElementById("form-task-description")
const formTaskDeadlineInput = document.getElementById("form-task-date");
const formSubmitBtn = document.getElementById("form-submit-btn");

// Add form validation
formSubmitBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const taskTitle = formTaskTitleInput.value;
    const taskDescription = formTaskDescriptionInput.value === "" ? null : formTaskDescriptionInput.value;
    const userDropDownChoice = projectDropDown.getUserChoiceId();
    const projectId = userDropDownChoice === -1 ? null : userDropDownChoice;
    const deadline = formTaskDeadlineInput.value;

    // Check that all fields are entered
    const checkStringNullOrEmpty = (str) => {
        return str === null || str === "";
    }
    if (checkStringNullOrEmpty(taskTitle) || checkStringNullOrEmpty(deadline) || userDropDownChoice === null){
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Enter all input fields");
        return;
    }

    // Send request to the server
    const operationResult = await localTaskController.addNewTask(taskTitle, taskDescription, projectId, deadline);
    if (operationResult.success){
        openPopup(successPopup, overlay);
    }
    else {
        openPopup(failPopup, overlay);
    }
});
