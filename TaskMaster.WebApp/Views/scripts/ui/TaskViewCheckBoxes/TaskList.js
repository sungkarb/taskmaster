import TaskCheckBox from "./ViewTaskCheckBox.js";

const TaskList = function(){
    this._tasksCheckBoxArray = [];
    this._taskListHeaderDom = (() => {
        const result = document.createElement("h3");
        return result;
    })();

    this._taskListDom = (() => {
        const result = document.createElement("div");
        result.classList.add("task-list");
        result.appendChild(this._taskListHeaderDom);
        return result;
    })();

    /**
     * Sets the header text of the list
     * 
     * @param {string} headerText - header text of the list
     */
    this.setHeaderText = (headerText) => {
        this._taskListHeaderDom.textContent = headerText;
        return this;
    };

    /**
     * Adds new task to the task list
     * 
     * @param {TaskCheckBox} taskCheckBox 
     */
    this.addNewTask = (taskCheckBox) => {
        this._tasksCheckBoxArray.push(taskCheckBox);
        this._taskListDom.appendChild(taskCheckBox.getCheckBoxDom());
        return this;
    };

    /**
     * Gets all task check boxes assigned to this task list
     * 
     * @returns {TaskCheckBox[]} array of task check box ui componets
     */
    this.getAllTaskCheckBoxes = () => {
        return this._tasksCheckBoxArray;
    }

    /**
     * Checks if task list contains check box
     * 
     * @param {TaskCheckBox} taskCheckBox 
     * @returns {bool} true if task list has task check box and false otherwise
     */
    this.hasTaskCheckBox = (taskCheckBox) => {
        return taskCheckBox in _tasksCheckBoxArray;
    }

    /**
     * Removes check box from task list
     * 
     * @param {TaskCheckBox} taskCheckBox 
     */
    this.removeTaskCheckBox = (taskCheckBox) => {
        this._tasksCheckBoxArray = this._tasksCheckBoxArray.filter((val) => val.getTaskModel().id !== taskCheckBox.getTaskModel().id);
        this._taskListDom.removeChild(taskCheckBox.getCheckBoxDom());
    }

    /**
     * Gets the task list dom
     * 
     * @returns {HTMLDivElement} task list dom
     */
    this.getTaskListDom = () => {
        return this._taskListDom;
    }

    /**
     * Gets the dom element for task list header
     * 
     * @returns {HTMLHeadElement} task list header
     */
    this.getTaskListHeaderDom = () => {
        return this._taskListHeaderDom;
    }
}

export default TaskList;
