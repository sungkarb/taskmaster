/**
 * Sends an update user request with this information. Notable image should
 * be a base 64 string for it to work
 * 
 * @param {string} email 
 * @param {string} password 
 * @param {string} firstName 
 * @param {string} lastName 
 * @param {string} userBio 
 * @param {string} imgBase64 
 */
const UpdateUserRequest = function(email, password, firstName, lastName, userBio, imgBase64){
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
    this.userBio = userBio;
    this.imgBase64 = imgBase64;
};

export default UpdateUserRequest;
