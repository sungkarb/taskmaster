/**
 * Helper controller to check token validity
 */
const LocalAuthController = function(){
    /**
     * Validate that token is valid
     * 
     * @param {string} token - authentification token
     * @returns true if token is valid and false otherwise
     */
    this.validateToken = async function(token){
        const response = await fetch("http://localhost:5143/api/auth/validate", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            },
        });

        return response.ok;
    }   
}

export default LocalAuthController;
