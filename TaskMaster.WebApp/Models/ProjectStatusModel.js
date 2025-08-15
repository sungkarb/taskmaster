/**
 * Model representing project status
 * 
 * @param {int} id 
 * @param {string} statusName 
 */
const ProjectStatusModel = function(id, statusName){
    this.id = id;
    this.statusName = statusName;
}

/**
 * Desearealizes object from http request
 * 
 * @param {object} tableRow 
 * @returns {ProjectStatusModel}
 */
ProjectStatusModel.deserealizeObject = function(tableRow){
    return new ProjectStatusModel(
        tableRow.id,
        tableRow.statusName
    );
}

/**
 * Desearealizes multiple objects and creates a dictionary
 * indexed by id
 * 
 * @param {object[]} objects 
 * @returns {Map<int, ProjectStatusModel>}
 */
ProjectStatusModel.createDictionary = function(objects){
    const result = new Map();
    for (let i = 0; i < objects.length; i++){
        const projectStatusModel = ProjectStatusModel.deserealizeObject(objects[i]);
        result.set(projectStatusModel.id, projectStatusModel);
    }
    return result;
}

export default ProjectStatusModel;
