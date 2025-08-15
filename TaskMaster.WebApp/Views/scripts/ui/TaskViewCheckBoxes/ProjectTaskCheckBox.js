import BaseTaxCheckBox from "./BaseTaxCheckBox.js";
import TaskModel from "../../../../Models/TaskModel.js";

/**
 * Task checkbox for project view page
 * 
 * @param {TaskModel} taskModel - information about task
 */
const ProjectTaskCheckBox = function(taskModel)
{
    this._taskModel = taskModel;

    this._taskTitleDom = (() => {
        const result = document.createElement("span");
        return result;
    })();

    this._taskSubtitleDom = (() => {
        const result = document.createElement("span");
        result.classList.add("grey-text");
        result.classList.add("small-text");
        return result;
    })();

    this._taskCheckIconDom = (() => {
        const result = document.createElement("i");
        result.classList.add("bx");
        result.classList.add("bx-check");
        result.classList.add("central-icon");
        result.style.color = "#000";
        return result;
    })();

    this._taskButtonDom = (() => {
        const result = document.createElement("button");
        result.classList.add("task-btn");
        if (this._taskModel.completed){
            result.appendChild(this._taskCheckIconDom);
        }
        return result;
    })();

    this._taskCheckBoxDom = (() => {
        const result = document.createElement("div");
        result.classList.add("task");
        result.appendChild(this._taskButtonDom);
        
        const wrapper = document.createElement("p");
        wrapper.appendChild(this._taskTitleDom);
        wrapper.appendChild(document.createElement("br"));
        wrapper.appendChild(this._taskSubtitleDom);
        result.appendChild(wrapper);

        return result;
    })();

    /**
     * Gets task model
     * 
     * @returns {TaskModel} task information associated with this check box
     */
    this.getTaskModel = () => {
        return this._taskModel;
    }

    // Inherit base functionality
    BaseTaxCheckBox.call(this, taskModel);
}

export default ProjectTaskCheckBox;