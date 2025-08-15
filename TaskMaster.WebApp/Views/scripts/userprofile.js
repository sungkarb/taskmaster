import AnimationHelpers from "./helpers/animation.js";
import TimeHelpers from "./helpers/time.js";
import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalUserController from "../../Controllers/LocalControllers/ApiControllers/LocalUserController.js";
import TaskModel from "../../Models/TaskModel.js";
import BinaryHelpers from "./helpers/binaryencoders.js";
import FileHelper from "./helpers/filehelper.js";
import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";
import UpdateUserRequest from "../../Controllers/TDOs/UpdateUserRequest.js";

// Attach success, fail popups and overlay
const successPopup = new SuccessPopup().setPopupHeaderText("Profile Update Successful!")
                                        .setPopupMessage("Profile has been changed! You can view changes in a settings window.")
                                        .setPopupBtnText("Close");

const failPopup = new FailPopup().setPopupHeaderText("Failed to Update User Profile")
                                    .setPopupMessage("There was an error while updating your profile. Please try again")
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
    window.location.reload();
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

// Make animation for showing and hiding update section
const updateBtn = document.getElementById("user-profile-update-btn");
const updateSection = document.getElementById("user-profile-change-section");

updateSection.style.height = "auto";
const updateSectionTargetHeight = updateSection.scrollHeight;
updateSection.style.height = "0px";

// Show or hide buttons
const updateImgBtns = document.getElementById("user-profile-img-btns");
const updateImgMsg = document.getElementById("user-profile-img-msg");

let isSeen = false;
updateBtn.addEventListener("click", (e) => {
    isSeen = !isSeen;
    if (isSeen){
        // Make menu appear
        requestAnimationFrame(AnimationHelpers.attachSlideInAnimation(updateSection, updateSectionTargetHeight, 800));

        // Add image buttons
        updateImgBtns.style.display = "block";
        updateImgMsg.style.display = "none";
    }
    else {
        // Make menu disappear
        requestAnimationFrame(AnimationHelpers.attachSlideOutAnimation(updateSection, 800));

        // Hide image buttons
        updateImgBtns.style.display = "none";
        updateImgMsg.style.display = "block";
    }
});

// Get all tasks first
const localStorageController = new LocalStorageController();
const localTaskController = new LocalTaskController(localStorageController.getToken());
const localUserController = new LocalUserController();
const taskOperationResult = await localTaskController.getUserTasks();
const taskDictionary = TaskModel.createDictionary(taskOperationResult.data);

// Compute statistics
let totalTasks = 0;
let activeTasks = 0;
let completedTasks = 0;
let overdueTasks = 0;
let dueTodayTasks = 0;

const currentTime = new Date();
for (let taskModel of taskDictionary.values()){
    totalTasks += 1;
    if (!taskModel.completed){
        activeTasks += 1;
    }
    else {
        completedTasks += 1;
    }

    if (taskModel.deadline.getMilliseconds() < currentTime.getMilliseconds()){
        overdueTasks += 1;
    }
    else if ((taskModel.deadline.getMilliseconds() - currentTime.getMilliseconds()) < TimeHelpers.computeMilisecondsInDays(1)) {
        dueTodayTasks += 1;
    }
}
const completionRate = completedTasks === 0 ? 0 : completedTasks / totalTasks;

// Write statistics to dom
const totalTasksDom = document.getElementById("total-tasks");
const activeTasksDom = document.getElementById("active-tasks");
const completedTasksDom = document.getElementById("completed-tasks");
const overdueTasksDom = document.getElementById("overdue-tasks");
const todayTasksDom = document.getElementById("today-tasks");
const completionRateDom = document.getElementById("task-completion-percentage");

totalTasksDom.textContent = totalTasks;
activeTasksDom.textContent = activeTasks;
completedTasksDom.textContent = completedTasks;
overdueTasksDom.textContent = overdueTasks;
todayTasksDom.textContent = dueTodayTasks;
completionRateDom.textContent = completionRate.toFixed(2) * 100 + "%";

// Write down user information in form
const defaultImg = "../images/defaultimage.png";
const userModel = localStorageController.getUser();

const inputFirstNameDom = document.getElementById("input-firstname");
const inputLastNameDom = document.getElementById("input-lastname");
const inputEmailDom = document.getElementById("input-email");
const inputUserBioDom = document.getElementById("input-userbio");

inputFirstNameDom.value = userModel.firstName;
inputLastNameDom.value = userModel.lastName;
inputEmailDom.value = userModel.email;
inputUserBioDom.value = userModel.userBio;


// Make file select appear on button 
const updatePictureBtnDom = document.getElementById("change-picture-btn");
const updatePictureFileInputDom = document.getElementById("input-file");
const userProfileImageDom = document.getElementById("user-profile-img");
userProfileImageDom.src = userModel.imgUrl ? userModel.imgUrl : defaultImg;
updatePictureBtnDom.addEventListener("click", (e) => {
    updatePictureFileInputDom.click();
});

// Get file bytes and display image in dom
let base64String = null;
updatePictureFileInputDom.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file)
        return;

    const fileExtension = FileHelper.getExtension(file.name);
    if (fileExtension !== "png" && fileExtension !== "jpg" && fileExtension !== "jpeg"){
        alert("Images are supported only for png and jpg formats");
        return;
    }

    const reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onload = () => {
        const imageBytes = new Uint8Array(reader.result);
        base64String = BinaryHelpers.uint8ToBase64String(imageBytes);
        userProfileImageDom.src = `data:image/${fileExtension};base64,${base64String}`;
    }
});

// On remove remove image information
const removeImageBtn = document.getElementById("remove-btn");
removeImageBtn.addEventListener("click", (e) => {
    base64String = null;
    userProfileImageDom.src = defaultImg;
});

const saveChangesBtn = document.getElementById("save-changes-btn");
saveChangesBtn.addEventListener("click", async (e) => {
    console.log("Updating user");

    // Check that all input form fields are correct
    const firstName = inputFirstNameDom.value;
    const lastName = inputLastNameDom.value;
    const email = inputEmailDom.value;
    const userBio = inputUserBioDom.value;

    if (!firstName || !lastName || !email){
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Please enter all field inputs");
        return;
    }

    // Update user information at this point
    const updateRequest = new UpdateUserRequest(email, userModel.password, firstName, lastName, userBio, base64String);
    const result = await localUserController.updateUser(updateRequest, localStorageController.getToken());
    if (result.success){
        // On success, we want to delete previous user information and reload page
        localStorageController.clearUser();
        openPopup(successPopup, overlay);
    }
    else {
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("There was an error while updating your profile. Please try again");
    }
});
