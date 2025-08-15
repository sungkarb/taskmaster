import TaskModel from "../../../../Models/TaskModel.js";

/**
 * Defines basic functional of a task check box
 * 
 * @param {TaskModel} 
 */
const BaseTaxCheckBox = function(taskModel)
{
    /**
     * Update task model completeness here
     */
    this._taskButtonDom.addEventListener("click", (e) => {
        this._taskModel.completed = !this._taskModel.completed;
        if (this._taskModel.completed){
            this._taskButtonDom.appendChild(this._taskCheckIconDom);
        }
        else {
            this._taskButtonDom.removeChild(this._taskCheckIconDom);
        }
    });

    /**
     * Sets the title of the task in checkbox
     * 
     * @param {string} title - title of the task
     */
    this.setTaskTitle = (title) => {
        this._taskTitleDom.textContent = title;
        return this;
    }

    /**
     * Sets the task subtitle in checkbox
     * 
     * @param {string} subtitle - name of the project
     */
    this.setSubtitle = (subtitle) => {
        this._taskSubtitleDom.textContent = subtitle;
        return this;
    }

    /**
     * Adds button handler for the checkbox
     * 
     * @param {*} callback 
     */
    this.addBtnHandler = (callback) => {
        this._taskButtonDom.addEventListener("click", callback);
        return this;
    }

    /**
     * Make task overdue and add red text styling
     */
    this.makeTaskOverdue = () => {
        this._taskTitleDom.classList.add("red-text");
        this._taskSubtitleDom.classList.remove("task-subtitle");
        this._taskSubtitleDom.classList.add("red-text");
        return this;
    };

    /**
     * Gets the main checkbox div
     * 
     * @returns {HTMLDivElement} task checkbox with information
     */
    this.getCheckBoxDom = function(){
        return this._taskCheckBoxDom;
    }

    /**
     * Gets the task status
     * 
     * @returns {boolean} true if task is marked completed and false otherwise
     */
    this.getTaskCompleted = function(){
        return this._completed;
    }

     /**
     * Gets task model
     * 
     * @returns {TaskModel} task information associated with this check box
     */
     this.getTaskModel = () => {
        return this._taskModel;
    }
}

export default BaseTaxCheckBox;
