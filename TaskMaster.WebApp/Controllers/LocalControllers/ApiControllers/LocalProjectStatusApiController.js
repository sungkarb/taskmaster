import HttpStatusCodes from "../../Helpers/HttpStatusCodes.js";
import OperationResult from "../../Helpers/OperationResult.js";

/**
 * Handles retrievel of project statuses
 */
const LocalProjectStatusController = function(){
    const PROJECT_STATUS_API_ROUTE_START = "http://localhost:5143/api/projectstatus";

    /**
     * Fetches project statuses
     * 
     * @returns get operation result
     */
    this.getAllProjectStatuses = async function(){
        const response = await fetch(PROJECT_STATUS_API_ROUTE_START, {
            method: "GET",
        });

        if (response.ok){
            const projectStatuses = await response.json();
            console.log(projectStatuses);
            return new OperationResult(true, projectStatuses, null);
        }
        else if (response.status === HttpStatusCodes.InternalServerIssue){
            return new OperationResult(false, null, "Internal Server Issue");
        }
        else {
            return new OperationResult(false, null, "Bad Request");
        }
    }
}

export default LocalProjectStatusController;
