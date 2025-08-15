import AnimationHelpers from "./helpers/animation.js";
import TimeHelpers from "./helpers/time.js";
import DomControllers from "./helpers/domcontroller.js";

import LocalStorageController from "../../Controllers/LocalControllers/StorageControllers/LocalStorageController.js";
import LocalTaskController from "../../Controllers/LocalControllers/ApiControllers/LocalTaskController.js";
import LocalProjectController from "../../Controllers/LocalControllers/ApiControllers/LocalProjectController.js";

import TaskModel from "../../Models/TaskModel.js";
import ProjectModel from "../../Models/ProjectModel.js";
import TaskCheckBox from "./ui/TaskViewCheckBoxes/ViewTaskCheckBox.js";
import TaskList from "./ui/TaskViewCheckBoxes/TaskList.js";

/**
 * Creates a Div element that can slide when pressed
 * 
 * @param {HTMLButtonElement[]} btns 
 * @param {HTMLDivElement} btnContainer 
 * @param {HTMLDivElement[]} sections
 * @returns {HTMLDivElement} slider dom element
 */
const createSlider = (btns, btnContainer, sections) => {
    const DURATION = AnimationHelpers.DURATION;
    const _compareFloats = AnimationHelpers.compareFloats;
    const _computeNewValueFromDelta = AnimationHelpers.computeNewValueFromDelta;
    
    /**
     * Creates a fade in animation for specific section
     * 
     * @param {Number} i - section id to press
     * @param {HTMLDivElement[]} sections - array of sections
     */
    const _attachFadeInAnimation = (i, sections) => {
        // Make all sections invincible besides requested section
        for (let indx = 0; indx < sections.length; indx++){
            if (indx === i){
                sections[indx].style.display = "block";
            }
            else {
                sections[indx].style.display = "none";
            }
        }

        return AnimationHelpers.attachFadeInAnimation(sections[i]);
    }

    /**
     * Creates a slider that slides from one button to another while also
     * adoption button side in smooth animaiton
     * 
     * @param {HTMLButtonElement} button - button that was pressed
     * @param {Number} btnOffset - button offset relative to its container
     * @param {HTMLDivElement} slider - slider that moves
     */
    const _attachSliderAnimation = (button, btnOffset, slider) => {
        const [startPosition, startWidth] = [parseFloat(slider.style.left), parseFloat(slider.style.width)];
        const [endPosition, endWidth] = [btnOffset, button.clientWidth];

        let startTime = null;
        function animate(timestamp){
            if (startTime === null){
                startTime = timestamp;
            }

            const delta = (timestamp - startTime) / DURATION;
            const newWidth = _computeNewValueFromDelta(startWidth, endWidth, delta);
            slider.style.width = newWidth + "px";

            const newPosition = _computeNewValueFromDelta(startPosition, endPosition, delta);
            slider.style.left = newPosition + "px";
            if (newPosition !== endPosition){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }

    const slider = document.createElement("div");
    slider.classList.add("smooth-slider");

    const containerOffset = btnContainer.getBoundingClientRect().x;
    const btnOffsets = [];
    for (let i = 0; i < btns.length; i++){
        const button = btns[i];
        btnOffsets.push(button.getBoundingClientRect().x - containerOffset);
    }

    for (let i = 0; i < btns.length; i++){
        const button = btns[i];
        button.addEventListener("click", (e) => {
            const sliderAnimation = _attachSliderAnimation(button, btnOffsets[i], slider);
            const swipeAnimation = _attachFadeInAnimation(i, sections);
            requestAnimationFrame(sliderAnimation);
            requestAnimationFrame(swipeAnimation);
        });
    }
    
    // Make slider initially side with the first button
    const firstButton = btns[0];
    slider.style.width = firstButton.clientWidth + "px";
    slider.style.left = btnOffsets[0] + "px";
    return slider;
};

// Create slider and fade in animation for this page
const btns = document.getElementById("task-project-btns").getElementsByTagName("button");
const btnContainer = document.getElementById("task-project-select-section");
const taskSection = document.getElementById("tasks-view");
const projectSection = document.getElementById("projects-view");
const completedTasksSection = document.getElementById("completed-tasks-view");
btnContainer.appendChild(createSlider(btns, btnContainer, [taskSection, projectSection, completedTasksSection]));


// Fetch tasks and projects
const localStorageController = new LocalStorageController();
const localTaskController = new LocalTaskController(localStorageController.getToken());
const localProjectController = new LocalProjectController(localStorageController.getToken());

// Start fetching resources in parallel
const [taskOperationPromise, projectOperationPromise] = [localTaskController.getUserTasks(), localProjectController.getUserProjects()];
const [taskOperationResult, projectOperationResult] = [await taskOperationPromise, await projectOperationPromise];

// Create task and project dictionaries for more efficient access by id
const taskDictionary = TaskModel.createDictionary(taskOperationResult.data);
const projectDictionary = ProjectModel.createDictionary(projectOperationResult.data);

// Create a snapshot of task completions
const taskModelSnapshot = [];
for (let taskModel of taskDictionary.values()){
    taskModelSnapshot.push([taskModel.id, taskModel.completed]);
}

const TaskSectionLists = (() => {
    const overdueTasks = new TaskList().setHeaderText("Overdue");
    overdueTasks.getTaskListHeaderDom().classList.add("dark-red-text");

    const todayTasks = new TaskList().setHeaderText("Today");
    const tomorrowTasks = new TaskList().setHeaderText("Tomorrow");
    const upcominTaskMapper = new Map();

    // Add overdue, today, and tomorrow lists to the dom immediately and make them invinsible
    for (let taskList of [overdueTasks, todayTasks, tomorrowTasks]){
        taskList.getTaskListDom().style.display = "none";
        taskSection.appendChild(taskList.getTaskListDom());
    }

    const _computeNumDays = (taskModel) => {
        const timeDif = TimeHelpers.computeTimeDifference(taskModel.deadline, new Date());
        const numDays = TimeHelpers.computeDaysInMiliseconds(timeDif);
        return numDays;
    }

    /**
     * Helper function to find index at which to insert considering when deadline is for upcoming tasks
     * 
     * @param {TaskModel} taskModel
     */
    const _getUpcomingTaskListIndx = (taskModel) => {
        const numDays = _computeNumDays(taskModel);
        let indx = 0;
        for (let keyDays of upcominTaskMapper.keys()){
            if (numDays < keyDays){
                break;
            }
            indx += 1;
        }
        return indx + 3;
    }

    /**
     * adds new task to the task section list
     * 
     * @param {TaskModel} taskModel 
     */
    const addTaskCheckBox = (taskModel) => {
        const taskCheckBox = new TaskCheckBox(taskModel);
        taskCheckBox.addBtnHandler((e) => {
            e.stopPropagation();
            TaskSectionLists.removeTaskCheckBox(taskModel);
            ProjectTaskSectionLists.removeTaskCheckBox(taskModel);
            CompletedTaskSectionLists.addTaskCheckBox(taskModel);
        });

        // Navigate user to edit task page
        taskCheckBox.getCheckBoxDom().addEventListener("click", (e) => {
            window.location.href = `http://localhost:5500/Views/html/taskinfo.html?id=${taskModel.id}`;
        })

        // Fill in boxes
        taskCheckBox.setTaskTitle(taskModel.taskTitle);
        if (taskModel.projectId){
            taskCheckBox.setSubtitle(projectDictionary.get(taskModel.projectId).projectName);
        }

        const curretDate = new Date();
        const timeDif = TimeHelpers.computeTimeDifference(taskModel.deadline, curretDate);
        if (timeDif < 0){
            taskCheckBox.makeTaskOverdue();
            overdueTasks.addNewTask(taskCheckBox);
            if (overdueTasks.getAllTaskCheckBoxes().length > 0){
                overdueTasks.getTaskListDom().style.display = "block";
            }
        }
        else if (timeDif < TimeHelpers.computeMilisecondsInDays(1)){
            todayTasks.addNewTask(taskCheckBox);
            if (todayTasks.getAllTaskCheckBoxes().length > 0){
                todayTasks.getTaskListDom().style.display = "block";
            }
        }
        else if (timeDif < TimeHelpers.computeMilisecondsInDays(2)){
            tomorrowTasks.addNewTask(taskCheckBox);
            if (tomorrowTasks.getAllTaskCheckBoxes().length > 0){
                tomorrowTasks.getTaskListDom().style.display = "block";
            }
        }
        else {
            // Check for this upcoming task that there is already a task list
            const numDays = TimeHelpers.computeDaysInMiliseconds(timeDif);
            if (upcominTaskMapper.has(numDays)){
                const upcomingTaskList = upcominTaskMapper.get(numDays);
                upcomingTaskList.addNewTask(taskCheckBox);
            }
            // If not, create new task list for this day and store dom in correct place
            else {
                const newTaskList = new TaskList().setHeaderText(taskModel.deadline.toDateString());
                newTaskList.addNewTask(taskCheckBox);
                const indx = _getUpcomingTaskListIndx(taskModel);
                DomControllers.insertChildAtIdx(taskSection, newTaskList.getTaskListDom(), indx);
                upcominTaskMapper.set(numDays, newTaskList);
            }
        }
    }

    /**
     * Removes task check box
     * 
     * @param {TaskModel} taskModel 
     */
    const removeTaskCheckBox = (taskModel) => {
        // Check each task list if it has a task madel and remove it
        const taskLists = [overdueTasks, todayTasks, tomorrowTasks];
        taskLists.push(...upcominTaskMapper.values());
        for (let taskList of taskLists){
            const searcRes = taskList.getAllTaskCheckBoxes().filter((taskCheckBox) => taskCheckBox.getTaskModel().id === taskModel.id);
            if (searcRes.length !== 1){
                continue;
            }
            const [taskCheckBox] = searcRes;
            taskList.removeTaskCheckBox(taskCheckBox);
            if (taskList.getAllTaskCheckBoxes().length === 0){
                if (taskList in [overdueTasks, todayTasks, tomorrowTasks]){
                    // in case of these three, just make tasklist invinsible
                    taskList.getTaskListDom().style.display = "none";
                }
                else {
                    // Remove tasklist from the dom and from the mapping as well
                    taskSection.removeChild(taskList.getTaskListDom());
                    upcominTaskMapper.delete(_computeNumDays(taskModel));
                }
            }
        }
    }

    /**
     * Gets all task lists inside of the section
     * 
     * @return {TaskList[]} list of tasklists
     */
    const getTaskLists = () => {
        const result = [overdueTasks, todayTasks, tomorrowTasks];
        result.push(...upcominTaskMapper.values());
        return result;
    }

    return {
        addTaskCheckBox: addTaskCheckBox,
        removeTaskCheckBox: removeTaskCheckBox,
        getTaskLists: getTaskLists
    }
})();

const ProjectTaskSectionLists = (() => {
    // Create for each project separate task list
    const projectMap = new Map();
    for (let [_, projectModel] of projectDictionary){
        const projectTaskList = new TaskList().setHeaderText(projectModel.projectName);
        projectMap.set(projectModel.id, projectTaskList);
    }

    /**
     * adds new task to the project section list
     * 
     * @param {TaskModel} taskModel 
     */
    const addTaskCheckBox = (taskModel) => {
        const taskCheckBox = new TaskCheckBox(taskModel);
        if (!taskCheckBox.getTaskModel().projectId){
            return;
        }
        taskCheckBox.addBtnHandler((e) => {
            e.stopPropagation();
            TaskSectionLists.removeTaskCheckBox(taskModel);
            ProjectTaskSectionLists.removeTaskCheckBox(taskModel);
            CompletedTaskSectionLists.addTaskCheckBox(taskModel);
        });

        // Navigate user to edit task page
        taskCheckBox.getCheckBoxDom().addEventListener("click", (e) => {
            window.location.href = `http://localhost:5500/Views/html/taskinfo.html?id=${taskModel.id}`;
        });

        // Add task to appropriate list and to dom
        taskCheckBox.setTaskTitle(taskModel.taskTitle);
        taskCheckBox.setSubtitle(TaskModel.getDeadlineStringRepr(taskModel));

        const projectId = taskCheckBox.getTaskModel().projectId;
        const projectTaskList = projectMap.get(projectId);
        projectTaskList.addNewTask(taskCheckBox);
        if (projectTaskList.getAllTaskCheckBoxes().length === 1){
            // Determine position to insert project section
            let indx = 0;
            for (let iterTaskList of projectMap.values()){
                if (iterTaskList.getAllTaskCheckBoxes().length === 0 || iterTaskList === projectTaskList){
                    continue;
                }

                const projectName = projectTaskList.getTaskListHeaderDom().textContent.toLowerCase();
                const iterName = iterTaskList.getTaskListHeaderDom().textContent.toLowerCase();
                if (projectName < iterName){
                    break;
                }
                indx += 1;
            }
            DomControllers.insertChildAtIdx(projectSection, projectTaskList.getTaskListDom(), indx);
        }
    }

    /**
     * removes task check box from project section
     * 
     * @param {TaskModel} taskModel 
     */
    const removeTaskCheckBox = (taskModel) => {
        if (!taskModel.projectId){
            return;
        }
        const projectId = taskModel.projectId;
        const projectTaskList = projectMap.get(projectId);
        const [taskCheckBox] = projectTaskList.getAllTaskCheckBoxes().filter((value) => value.getTaskModel().id === taskModel.id);
        projectTaskList.removeTaskCheckBox(taskCheckBox);

        // Remove from DOM if there are no check boxes left
        if (projectTaskList.getAllTaskCheckBoxes().length === 0){
            projectSection.removeChild(projectTaskList.getTaskListDom());
        }
    }

    /**
     * Gets all task lists inside of the section
     * 
     * @return {TaskList[]} list of tasklists
     */
    const getTaskLists = () => {
        return [...projectMap.values()];
    }

    return {
        addTaskCheckBox: addTaskCheckBox,
        removeTaskCheckBox: removeTaskCheckBox,
        getTaskLists: getTaskLists
    }
})();

const CompletedTaskSectionLists = (() => {
    const completedTaskList = new TaskList().setHeaderText("Completed");
    completedTasksSection.appendChild(completedTaskList.getTaskListDom());

    /**
     * adds new task to the completed section list
     * 
     * @param {TaskModel} taskModel 
     */
    const addTaskCheckBox = (taskModel) => {
        if (!taskModel.completed){
            return;
        }
        
        const taskCheckBox = new TaskCheckBox(taskModel);
        taskCheckBox.addBtnHandler((e) => {
            e.stopPropagation();
            TaskSectionLists.addTaskCheckBox(taskModel);
            ProjectTaskSectionLists.addTaskCheckBox(taskModel);
            CompletedTaskSectionLists.removeTaskCheckBox(taskModel);
        });
        taskCheckBox.setTaskTitle(taskModel.taskTitle);
        taskCheckBox.setSubtitle(TaskModel.getDeadlineStringRepr(taskModel));
        completedTaskList.addNewTask(taskCheckBox);

        // Navigate user to edit task page
        taskCheckBox.getCheckBoxDom().addEventListener("click", (e) => {
            window.location.href = `http://localhost:5500/Views/html/taskinfo.html?id=${taskModel.id}`;
        });
    }

    /**
     * removes task check box from project section
     * 
     * @param {TaskModel} taskModel 
     */
    const removeTaskCheckBox = (taskModel) => {
        const [taskCheckBox] = completedTaskList.getAllTaskCheckBoxes().filter((value) => value.getTaskModel().id === taskModel.id);
        completedTaskList.removeTaskCheckBox(taskCheckBox);
    }

    /**
     * Gets all task lists inside of the section
     * 
     * @return {TaskList[]} list of tasklists
     */
    const getTaskLists = () => {
        return [completedTaskList];
    }

    return {
        addTaskCheckBox: addTaskCheckBox,
        removeTaskCheckBox: removeTaskCheckBox,
        getTaskLists: getTaskLists,
    }
})();

// Append all task models to appropriate lists
for (let taskModel of taskDictionary.values()){
    if (taskModel.completed){
        CompletedTaskSectionLists.addTaskCheckBox(taskModel);
    }
    else {
        TaskSectionLists.addTaskCheckBox(taskModel);
        ProjectTaskSectionLists.addTaskCheckBox(taskModel);
    }
}

// When user leaves the page, push task updates
window.addEventListener("unload", (e) => {
    for (let i = 0; i < taskModelSnapshot.length; i++){
        const [taskId, taskOldCompletion] = taskModelSnapshot[i];
        const taskNewCompletion = taskDictionary.get(taskId).completed;

        // Push this task to update requests
        if (taskOldCompletion !== taskNewCompletion){
            console.log("Updating task with id " + taskId);
            console.log(taskDictionary.get(taskId));
            localStorageController.saveTaskUpdateRequest(taskDictionary.get(taskId));
        }
    }
});
