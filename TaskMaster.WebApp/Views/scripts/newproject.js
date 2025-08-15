import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalProjectStatusController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectStatusApiController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";
import ProjectStatusModel from "../../Models/ProjectStatusModel.js";
import InputDropDown from "./ui/DropDowns/InputDropDown.js";
import DropDownItem from "./ui/DropDowns/DropDownItem.js";
import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";

// Attach success, fail popups and overlay
const successPopup = new SuccessPopup().setPopupHeaderText("Project Added Successfully!")
                                        .setPopupMessage("Your new project has been added")
                                        .setPopupBtnText("Close")
                                        .setBtnEventHandler((e) => {
                                            closePopup(successPopup, overlay);
                                            window.location.href = "http://localhost:5500/Views/html/projectview.html";
                                        });

const failPopup = new FailPopup().setPopupHeaderText("Failed to Add Project")
                                    .setPopupMessage("There was an error while adding your project. Please try again")
                                    .setPopupBtnText("Try again")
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
        .appendChild(successPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(failPopup.getPopupDom());    


document.getElementsByTagName("body")[0]
        .appendChild(overlay.getOverlayDom());

// First get all project statuses
const localStorageController = new LocalStorageController();
const localProjectController = new LocalProjectController(localStorageController.getToken());
const projectStatusOperationResult = await (new LocalProjectStatusController()).getAllProjectStatuses();
const projectStatusDictionary = ProjectStatusModel.createDictionary(projectStatusOperationResult.data);
const itemArray = [];
for (let projectStatus of projectStatusDictionary.values()){
    console.log(projectStatus);
    itemArray.push(new DropDownItem(projectStatus.id, projectStatus.statusName));
}

// Attach input drop down
const formProjectNameInputDom = document.getElementById("form-project-title");
const formProjectStatusDropdownDomDom = document.getElementById("form-project-status-selector");
const formProjectStatusIconDom = document.getElementById("form-project-status-selector-icon");
const dropDownWrapperDom = document.getElementById("form-project-status-selector-wrapper");
const dropDown = new InputDropDown(formProjectStatusDropdownDomDom, itemArray, formProjectStatusIconDom);
dropDownWrapperDom.appendChild(dropDown.getDropDownDom());

// Submit form 
const addBtnDom = document.getElementById("form-submit-btn");
addBtnDom.addEventListener("click", async (e) => {
    // Check that project name and project status was selected
    const projectName = formProjectNameInputDom.value;
    const projectStatusId = dropDown.getUserChoiceId();

    if (projectName === "" || projectStatusId === null){
        console.log({projectName, projectStatusId});
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Please enter all input fields");
        return;
    }

    const operationResult = await localProjectController.addNewProject(projectName, projectStatusId);
    if (operationResult.success){
        openPopup(successPopup, overlay);
    }
    else {
        openPopup(failPopup, overlay);
        successPopup.setPopupMessage("There was an error while adding your project. Please try again");
    }
});
