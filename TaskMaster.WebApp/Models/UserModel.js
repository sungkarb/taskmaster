/**
 * Class representing single user in the system
 * 
 * @param {string} email - user email
 * @param {string} password - user password
 * @param {string} firstName - user's first name
 * @param {string} lastName - user's last name
 * @param {string} userBio - user's biography
 * @param {string} imgUrl - user's profile image
 */
function UserModel(email, password, firstName, lastName, userBio = null, imgUrl = null){
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
    this.userBio = userBio;
    this.imgUrl = imgUrl;
}

/**
 * Desearializes object from the response body
 * 
 * @param {object} object
 * @returns {UserModel} desearialized instance of user model
 */
UserModel.deserealizeObject = function(object){
    return new UserModel(
        object.email,
        object.password,
        object.firstName,
        object.lastName,
        object.userBio,
        object.imgUrl
    );
}

/**
 * Desearealizes multiple objects and creates a dictionary
 * indexed by id
 * 
 * @param {object[]} objects 
 * @returns {Map<int, UserModel>}
 */
UserModel.createDictionary = function(objects){
    const result = new Map();
    for (let i = 0; i < objects.length; i++){
        const userModel = UserModel.deserealizeObject(objects[i]);
        result.set(userModel.id, userModel);
    }
    return result;
}

export default UserModel;
