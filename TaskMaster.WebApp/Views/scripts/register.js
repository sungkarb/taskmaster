import SuccessPopup from "./ui/Popups/SuccessPopup.js";
import FailPopup from "./ui/Popups/FailPopup.js";
import Overlay from "./ui/Overlay.js";
import LocalUserController from "../../Controllers/LocalControllers/ApiControllers/LocalUserController.js";

// Controls after how much time redirect to another page
const REDIRECT_TIMEOUT = 5000;

// Append success and fail popups, and overlay to the page
const successPopup = new SuccessPopup().setPopupHeaderText("Registration Successful")
                                        .setPopupMessage("Congratulations, your account has been successfully created.")
                                        .setPopupBtnText("Go to Login");

const failPopup = new FailPopup().setPopupHeaderText("Registration Failed")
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

// Append popup windows and overlay
document.getElementsByClassName("wrapper")[0]
        .appendChild(successPopup.getPopupDom());
document.getElementsByClassName("wrapper")[0]
        .appendChild(failPopup.getPopupDom());    


document.getElementsByTagName("body")[0]
        .appendChild(overlay.getOverlayDom());

// Get form inputs
const formFirstNameInput = document.getElementById("form-firstname-input");
const formLastNameInput = document.getElementById("form-lastname-input");
const formEmailInput = document.getElementById("form-email-input");
const formPasswordInput = document.getElementById("form-password-input");
const formConfirmPasswordInput = document.getElementById("form-confirm-password-input");
const formSubmitBtn = document.getElementById("form-submit-btn");

// Add return to main page for fail popup
failPopup.setBtnEventHandler((e) => {
    closePopup(failPopup, overlay);
});

// Add go to login page for success popup
successPopup.setBtnEventHandler((e) => {
    window.location.href = "http://localhost:5500/Views/html/login.html";
});

const apiController = new LocalUserController();
formSubmitBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    // First check input values
    const firstName = formFirstNameInput.value;
    const lastName = formLastNameInput.value;
    const email = formEmailInput.value;
    const password = formPasswordInput.value;
    const confirmPassword = formConfirmPasswordInput.value;

    if (firstName.length === 0 ||
        lastName.length === 0 ||
        email.length === 0 ||
        password.length === 0 ||
        confirmPassword.length === 0
    ){
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Fill all form fields");
        return;
    }

    if (password !== confirmPassword){
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage("Passwords do not match. Try again.");
        return;
    }

    // Send request to the server
    const operationResult = await apiController.registerUser(email, password, firstName, lastName);
    if (operationResult.success){
        openPopup(successPopup, overlay);
        // Automatically redirect after 5 seconds
        setTimeout(() => {
            window.location.href = "http://localhost:5500/Views/html/login.html";
        }, REDIRECT_TIMEOUT);
    }
    else {
        openPopup(failPopup, overlay);
        failPopup.setPopupMessage(operationResult.errorMessage);
    }
});
