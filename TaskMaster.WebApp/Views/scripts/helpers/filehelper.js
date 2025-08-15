const FileHelper = (function(){

    /**
     * Gets file extension from the filename
     * 
     * @param {string} fileName - name of the file
     * @return {string} file extension or null if there is no extension
     */
    const getExtension = function(fileName){
        const parts = fileName.split(".");
        if (parts.length > 1){
            return parts.pop();
        }
        return null;
    }

    return {
        getExtension
    }
})();

export default FileHelper;
