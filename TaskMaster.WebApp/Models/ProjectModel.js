/**
 * Model representing single project
 * 
 * @param {int} id 
 * @param {int} projectStatusId 
 * @param {string} projectName 
 */
const ProjectModel = function(id, projectStatusId, projectName){
    this.id = id;
    this.projectStatusId = projectStatusId;
    this.projectName = projectName;
}

/**
 * Desearealizes object from http request
 * 
 * @param {object} tableRow 
 * @returns {ProjectModel} resulting project
 */
ProjectModel.deserealizeObject = function(tableRow){
    return new ProjectModel(
        tableRow.id,
        tableRow.projectStatusId,
        tableRow.projectName
    );
}

/**
 * Desearealizes multiple objects and creates a dictionary
 * indexed by id
 * 
 * @param {object[]} objects 
 * @returns {Map<int, ProjectModel>}
 */
ProjectModel.createDictionary = function(objects){
    const result = new Map();
    for (let i = 0; i < objects.length; i++){
        const projectModel = ProjectModel.deserealizeObject(objects[i]);
        result.set(projectModel.id, projectModel);
    }
    return result;
}

export default ProjectModel;
