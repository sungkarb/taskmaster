/**
 * Represents a login request that user will send in json format
 * 
 * @param {string} email - user's email
 * @param {string} password - user's password
 */
function LoginRequest(email, password){
    this.email = email;
    this.password = password;
}

export default LoginRequest;
