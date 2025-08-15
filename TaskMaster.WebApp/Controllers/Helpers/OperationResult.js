
/**
 * Represents a result of an operation by controller
 * 
 * @param {boolean} success - indicates if operation was successful
 * @param {object} data - requested data on success
 * @param {string} errorMessage - message on error request
 */
function OperationResult(success, data, errorMessage){
    this.success = success;
    this.data = data;
    this.errorMessage = errorMessage;
}

export default OperationResult;
