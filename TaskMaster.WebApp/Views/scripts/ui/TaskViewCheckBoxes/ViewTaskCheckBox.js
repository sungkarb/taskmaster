import BaseTaxCheckBox from "./BaseTaxCheckBox.js";

/**
 * Task check box for task view page with special styling.
 * 
 * @param {TaskModel} taskModel - task information
 */
const ViewTaskCheckBox = function(taskModel){
    this._taskModel = taskModel;

    this._taskTitleDom = (() => {
        const result = document.createElement("span");
        result.classList.add("task-title");
        return result;
    })();

    this._taskSubtitleDom = (() => {
        const result = document.createElement("span");
        result.classList.add("task-subtitle");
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
        result.classList.add("task-complete-btn");
        if (this._taskModel.completed){
            result.appendChild(this._taskCheckIconDom);
        }
        return result;
    })();

    this._taskCheckBoxDom = (() => {
        const result = document.createElement("div");
        result.classList.add("task-item");

        const taskInformationParagraphDom = document.createElement("p");
        taskInformationParagraphDom.appendChild(this._taskTitleDom);
        taskInformationParagraphDom.appendChild(document.createElement("br"));
        taskInformationParagraphDom.appendChild(this._taskSubtitleDom);

        result.appendChild(taskInformationParagraphDom);
        result.appendChild(this._taskButtonDom);
        return result;
    })();

    // Inherit base functionality
    BaseTaxCheckBox.call(this, taskModel);
}

export default ViewTaskCheckBox;
