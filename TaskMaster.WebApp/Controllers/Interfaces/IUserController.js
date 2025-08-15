import UserModel from "../../Models/UserModel.js";
import OperationResult from "../Helpers/OperationResult.js";

/**
 * @interface Defines an interface for handling user operations
 */
function IUserController(){
    /**
     * Logins user into the system and provides authentification token
     * 
     * @param {string} email - user's email
     * @param {string} password - user's password
     * @returns {OperationResult} result of the operation
     */
    this.loginUser = async (email, password) => {
        throw new Error("Not implemented!");
    }

    /**
     * Registers user into the system
     * 
     * @param {string} email - user's email
     * @param {string} password - user's password
     * @param {string} firstName - user's first name
     * @param {string} lastName - user's last name
     * @returns {OperationResult} result of the operation.
     */
    this.registerUser = async (email, password, firstName, lastName) => {
        throw new Error("Not implemented!");
    }
}

export default IUserController;
