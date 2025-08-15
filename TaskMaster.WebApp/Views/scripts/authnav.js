import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalAuthController from "../../Controllers/LocalControllers/ApiControllers/LocalAuthController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalUserController from "../../Controllers/LocalControllers/ApiControllers/LocalUserController.js";
import FileHelper from "./helpers/filehelper.js";

// Check that user is autentificated and if not redirect him
const localStorageController = new LocalStorageController();
const localAuthController = new LocalAuthController();
const localUserController = new LocalUserController();
const localProjectController = new LocalProjectController(localStorageController.getToken());
const localTaskController = new LocalTaskController(localStorageController.getToken());
const token = localStorageController.getToken();
if (token === null){
    window.location.href = "http://localhost:5500/Views/html/login.html";
}
else if (!(await localAuthController.validateToken(token))){
    localStorageController.removeToken();
    window.location.href = "http://localhost:5500/Views/html/login.html";
}

// Check that we have project updates pending
const projectModels = localStorageController.getProjectUpdateRequests();
if (projectModels){
    await localProjectController.updateAllProjects(projectModels);
    localStorageController.clearProjectUpdateRequests();
}

// Check that we have task updates pending
const taskModels = localStorageController.getTaskUpdateRequests();
if (taskModels){
    await localTaskController.updateAllTasks(taskModels);
    localStorageController.clearTaskUpdateRequests();
}

// Fetch user information from server if not present
if (!localStorageController.getUser()){
    const operationResult = await localUserController.getUser(localStorageController.getToken());
    localStorageController.saveUser(operationResult.data);
}
// Setup navigation user profile image
const navProfileImageDom = document.getElementById("nav-user-image");
const userModel = localStorageController.getUser();
if (userModel.imgUrl){
    navProfileImageDom.src = userModel.imgUrl;
}
else {
    navProfileImageDom.src = "../images/defaultimage.png";
}


// On sign out, remove token from local storage and if we have project updates
// update all projects
const signOutBtn = document.getElementById("signout-btn");
signOutBtn.addEventListener("click", async (e) => {
    // Remove token
    localStorageController.removeToken();

    // Update all projects pending
    const projectModels = localStorageController.getProjectUpdateRequests();
    if (projectModels){
        await localProjectController.updateAllProjects(projectModels);
        localStorageController.clearProjectUpdateRequests();
    }

    // Update all tasks pending
    const taskModels = localStorageController.getTaskUpdateRequests();
    if (taskModels){
        await localTaskController.updateAllTasks(taskModels);
        localStorageController.clearTaskUpdateRequests();
    }

    // Remove user information
    localStorageController.clearUser();
    
    window.location.href = "http://localhost:5500/Views/html/login.html";
});

