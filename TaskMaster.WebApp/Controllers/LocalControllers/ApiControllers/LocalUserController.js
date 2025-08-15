import UserModel from "../../../Models/UserModel.js";
import IUserController from "../../Interfaces/IUserController.js";
import LoginRequest from "../../TDOs/LoginRequest.js";
import RegisterRequest from "../../TDOs/RegisterRequest.js";
import UpdateUserRequest from "../../TDOs/UpdateUserRequest.js";
import HttpStatusCodes from "../../Helpers/HttpStatusCodes.js";
import OperationResult from "../../Helpers/OperationResult.js";

/**
 * @implements {IUserController} User Api provider for the local server
 */
function LocalUserController(){
    // Inherit all interface methods
    IUserController.call(this);

    const USER_API_ROUTE_START = "http://localhost:5143/api/users";

    /**
     * Logins user into the system
     * 
     * @param {string} email - user's email
     * @param {string} password - user's password
     * @returns {OperationResult} result of the operation
     */
    this.loginUser = async (email, password) => {
        // Wrap data into login request
        const loginRequest = new LoginRequest(email, password);

        // Perform api call and get result
        try {
            const response = await fetch(USER_API_ROUTE_START + "/login", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(loginRequest)
            });
    
            // Check status and return user model
            if (response.ok){
                const httpBody = await response.json();
                return new OperationResult(true, httpBody.token, null);
            }
            else if (response.status === HttpStatusCodes.InternalServerIssue){ 
                return new OperationResult(false, null, "Internal server issue");
            }
            else {
                return new OperationResult(false, null, `No user with email '${email}' and password '${password}'`);
            }
        }
        catch {
            return new OperationResult(false, null, "Internal server issue");
        }
    };

    /**
     * Registers user into the system
     * 
     * @param {string} email - user's email
     * @param {string} password - user's password
     * @param {string} firstName - user's first name
     * @param {string} lastName - user's last name
     * @returns {OperationResult} result of the operation.
     */
    this.registerUser = async (email, password, firstUser, lastUser) => {
        // Wrap data into register request
        const registerRequest = new RegisterRequest(email, password, firstUser, lastUser);

        // Perform api call and get result
        try {
            const response = await fetch(USER_API_ROUTE_START + "/register", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(registerRequest)
            });
    
            // Check status and return user model
            if (response.ok){
                const httpBody = await response.json();
                return new OperationResult(true, UserModel.deserealizeObject(httpBody), null);
            }
            else if (response.status === HttpStatusCodes.InternalServerIssue){ 
                return new OperationResult(false, null, "Internal server issue");
            }
            else {
                return new OperationResult(false, null, `User with email '${email}' already exists`);
            }
        }
        catch {
            return new OperationResult(false, null, "Internal server issue");
        }
    };

    /**
     * Updates user information in the system. Notably allows
     * 
     * @param {UpdateUserRequest} updateUserRequest - contains information about new user update request
     * @param {string} token - user authentification token
     */
    this.updateUser = async (updateUserRequest, token) => {
        const response = await fetch(USER_API_ROUTE_START + "/updateUser", {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(updateUserRequest)
        });

        // Check status and return result of the opearation
        if (response.ok){
            return new OperationResult(true, null, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){ 
            return new OperationResult(false, null, "Internal server issue");
        }
        else {
            return new OperationResult(false, null, "Couldn't update user profile");
        }
    }

    /**
     * get user information by autentification token
     * 
     * @param {string} token - authentification token
     */
    this.getUser = async (token) => {
        const response = await fetch(USER_API_ROUTE_START + "/getUser", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        // Check status and return user model
        if (response.ok){
            const httpBody = await response.json();
            return new OperationResult(true, UserModel.deserealizeObject(httpBody), null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){ 
            return new OperationResult(false, null, "Internal server issue");
        }
        else {
            return new OperationResult(false, null, `User with email '${email}' already exists`);
        }
    }
}

export default LocalUserController;
