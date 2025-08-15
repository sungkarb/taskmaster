/**
 * @interface Interface that is responsible for encrypting data
 */
function IEncrypter(){
    /**
     * Encrypts string to secure representation
     * 
     * @param {string} str
     * @returns {string} encrypted string
     */
    this.hash = function(str){
        throw new Error("Not implemented!");
    }
}

export default IEncrypter;
