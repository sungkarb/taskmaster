/**
 * Represents a request to register user into the system
 * 
 * @param {string} email 
 * @param {string} password 
 * @param {string} firstName 
 * @param {string} lastName 
 */
function RegisterRequest(email, password, firstName, lastName){
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
}

export default RegisterRequest;
