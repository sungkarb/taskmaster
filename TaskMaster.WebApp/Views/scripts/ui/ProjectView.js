import StatusDropDown from "./DropDowns/StatusDropDown.js";
import ProjectModel from "../../../Models/ProjectModel.js";
import DropDownItem from "./DropDowns/DropDownItem.js";

/**
 * Project view row in the table. Specifically used for project view page
 * 
 * @param {ProjectModel} projectModel
 * @param {DropDownItem[]} itemArray
 */
const ProjectViewRow = function(projectModel, itemArray){
    this._projectModel = projectModel;
    this._itemArray = itemArray;

    this._projectNameDom = (() => {
        const result = document.createElement("p");
        result.textContent = projectModel.projectName;
        return result;
    })();

    this._projectTaskCountDom = (() => {
        const result = document.createElement("p");
        result.classList.add("grey-text");
        return result;
    })();

    this._projectStatusBtnDom = (() => {
        const result = document.createElement("button");
        result.style.width = "100%";
        result.classList.add("grey-btn");
        result.innerText = (() => {
            for (let i = 0; i < itemArray.length; i++){
                if (itemArray[i].id === projectModel.projectStatusId){
                    return itemArray[i].itemName;
                }
            }
            return "";
        })();
        return result; 
    })();

    this._projectBtnWrapperDom = (() => {
        const result = document.createElement("div");
        result.classList.add("status-btn-wrapper");
        result.appendChild(this._projectStatusBtnDom);
        return result;
    })();

    this._projectEditBtnDom = (() => {
        const result = document.createElement("a");
        result.href = `./editproject.html?id=${projectModel.id}`;
        result.classList.add("link-no-decoration");
        result.classList.add("slightly-more-grey-text");
        result.textContent = "Edit";
        return result;
    })();

    this._dropdown = null;

    this._projectViewRowDom = (() => {
        const result = document.createElement("div");
        result.classList.add("project-row");
        result.classList.add("big-line-height");

        result.appendChild(this._projectNameDom);
        result.appendChild(this._projectTaskCountDom);
        result.appendChild(this._projectBtnWrapperDom);
        result.appendChild(this._projectEditBtnDom);
        return result;
    })();

    /**
     * Sets the task count for this project
     * 
     * @param {int} taskCount 
     */
    this.setTaskCount = (taskCount) => {
        if (taskCount === 0){
            this._projectTaskCountDom.textContent = "No tasks";
        }
        else if (taskCount === 1){
            this._projectTaskCountDom.textContent = "1 task";
        }
        else if (taskCount > 0){
            this._projectTaskCountDom.textContent = `${taskCount} tasks`;
        }
        return this;
    }

    /**
     * Sets an event handler on clicking dropdown
     * 
     * @param {} callback 
     */
    this.setDropDownBtnHandler = (callback) => {
        this._dropdown.getDropDownDom().addEventListener("click", callback);
        return this;
    };

    /**
     * Creates a drop down and attaches to the wrapper. Should be called once
     * main dom file is attached to document.
     */
    this.createDropDown = () => {
        if (this._dropdown){
            return this;
        }

        this._dropdown = new StatusDropDown(this._projectStatusBtnDom, this._itemArray);
        this._projectBtnWrapperDom.appendChild(this._dropdown.getDropDownDom());
        return this;
    }

    /**
     * Returns drop down for this project row
     * 
     * @returns {StatusDropDown}
     */
    this.getDropDown = () => {
        return this._dropdown;
    };

    /**
     * Returns project model assigned to this project view row
     * 
     * @returns {ProjectModel}
     */
    this.getProjectModel = () => {
        return this._projectModel;
    }

    /**
     * Gets the DOM for table
     * 
     * @returns {HTMLDivElement} project row table
     */
    this.getProjectViewDom = () => {
        return this._projectViewRowDom;
    }
}

export default ProjectViewRow;
