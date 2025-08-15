import LocalUserController from "../../Controllers/LocalControllers/ApiControllers/LocalUserController.js";
import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";

// Controls after how much time redirect to another page
const REDIRECT_TIMEOUT = 5000;

// Create popup windows and overlay
const successPopup = new SuccessPopup().setPopupHeaderText("Login Successful")
                                        .setPopupMessage("Welcome back! You will be redirected shortly.")
                                        .setPopupBtnText("Continue");

const failPopup = new FailPopup().setPopupHeaderText("Login Failed")
                                    .setPopupMessage("Invalid email or password. Please try again.")
                                    .setPopupBtnText("Try Again")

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

// Get form components and submit button
const formEmailInput = document.getElementById("form-email-input");
const formPasswordInput = document.getElementById("form-password-input");
const formSubmitBtn = document.getElementById("form-submit-btn");

failPopup.setBtnEventHandler((e) => {
    // Remove all value from the form and close overlay
    formEmailInput.value = "";
    formPasswordInput.value = "";

    closePopup(failPopup, overlay);
});

successPopup.setBtnEventHandler((e) => {
    // Redirect to task page and save token
    window.location.href = "http://localhost:5500/Views/html/taskview.html";
});

const apiController = new LocalUserController();
const localStorageController = new LocalStorageController();
formSubmitBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    
    // Get email and password from input boxes
    const email = formEmailInput.value;
    const password = formPasswordInput.value;
    console.log({email, password});
    
    // Check that they are not empty
    if (email.length === 0 || password.length === 0){
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Fill all form fields");
        return;
    }

    // Send request to api controller
    const operationResult = await apiController.loginUser(email, password);
    if (operationResult.success){
        openPopup(successPopup, overlay);
        localStorageController.saveToken(operationResult.data);
        setTimeout(() => {
            // Redirect to task page
            window.location.href = "http://localhost:5500/Views/html/taskview.html";
        }, REDIRECT_TIMEOUT);
    }
    else {
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage(operationResult.errorMessage);
    }
});
