const Calendar = (() => {
    const ROWS = 6;
    const COLS = 7;

    // Initialize date values to current date
    const initDate = new Date();

    /**
     * Private fields
     */
    // Make sure that calendar view is set to the first day of month
    let currentCalendarViewDate = new Date(initDate);
    currentCalendarViewDate.setDate(1);

    // Hold reference to the dom element for rerendering
    let currentDayParagraph = null;
    const allDayBtnsArray = [];
    let selectedBtnIndx = null;
    
    /**
     * Allows to return what date user has selected
     * 
     * @returns {Date} date that user has entered or none if not selected
     */
    const getUserChosenDate = function(){
        if (selectedBtnIndx === null){
            return null;
        }

        const selectedBtn = allDayBtnsArray[selectedBtnIndx];
        const resultDate = new Date(currentCalendarViewDate);
        resultDate.setDate(resultDate.getDate() + parseInt(selectedBtn.textContent));
        return resultDate;
    }

    /**
     * Creates a calendar ui object to use
     * 
     * @returns {HTMLDivElement} calendar div
     */
    const createCalendarUI = function(){
        const calendar = document.createElement("div");
        calendar.classList.add("calendar");
        calendar.appendChild(_createCalendarNav());
        calendar.appendChild(_createWeekendsView());
        calendar.appendChild(_createDaysGrid());

        // Render the calendar and return ready ui object
        _rerenderCalendar();
        return calendar;
    }

    /**
     * Creates a calendar navigation with buttons to switch to
     * previous and next month with error checking
     * 
     * @returns {HTMLDivElement} navigation div with nav buttons
     */
    function _createCalendarNav(){
        /**
         * Creates a single navigation button which is either moves to the left or right
         * 
         * @param {boolean} isLeftBtn 
         * @returns {HTMLDivElement} wrapper for the single button
         */
        const _createNavBtns = (isLeftBtn) => {
            const btnWrapper = document.createElement("div");
            btnWrapper.classList.add("calendar-nav-btn-wrapper");

            const btn = document.createElement("button");
            btn.classList.add("calendar-nav-btn");

            const btnImage = document.createElement("i");
            btnImage.classList.add("bx");
            btnImage.classList.add(isLeftBtn ? "bx-chevron-left" : "bx-chevron-right");
            btnImage.style.color = "#000";

            btnWrapper.appendChild(btn);
            btn.appendChild(btnImage);

            btn.addEventListener("click", (e) => {
                console.log("I am triggered");

                const newDate = new Date(currentCalendarViewDate);
                if (isLeftBtn){
                    newDate.setMonth(newDate.getMonth() - 1);
                }
                else {
                    newDate.setMonth(newDate.getMonth() + 1);
                }

                // Allow to update current date and rerender the page
                currentCalendarViewDate = newDate;
                selectedBtnIndx = null;
                _rerenderCalendar();
            });

            return btnWrapper;
        }

        // Add all dom elements
        const calendarNav = document.createElement("div");
        calendarNav.classList.add("calendar-nav");
        
        calendarNav.appendChild(_createNavBtns(true));
        const calendarParagraph = document.createElement("p");
        currentDayParagraph = calendarParagraph;
        calendarNav.appendChild(calendarParagraph);
        calendarNav.appendChild(_createNavBtns(false));

        return calendarNav;
    };

    /**
     * @returns {HTMLDivElement} div container that lists all days of week
     */
    function _createWeekendsView(){
        const weekendDiv = document.createElement("div");
        weekendDiv.classList.add("weekdays");
        const weekendsArray = ["S", "M", "T", "W", "T", "F", "S"];
        for (let i = 0; i < weekendsArray.length; i++){
            const weekendParagraph = document.createElement("p");
            weekendParagraph.textContent = weekendsArray[i];
            weekendDiv.appendChild(weekendParagraph);
        }

        return weekendDiv;
    }

    /**
     * Creates a grid layout for viewing and selecting days
     * 
     * @returns {HTMLDivElement} days grid container
     */
    function _createDaysGrid(){

        /**
         * Creates new button for our grid
         * 
         * @param {Number} i - i'th button to create 
         * @returns {HTMLButtonElement} new button wrapper for main container
         */
        const _createSingleDayBtnWrapper = (i) => {
            const btnWrapper = document.createElement("div");
            btnWrapper.classList.add("calendar-nav-btn-wrapper");
            const btn = document.createElement("button");
            btnWrapper.appendChild(btn);

            // On pressing the button change user selected date and rerender layout
            btn.addEventListener("click", (e) => {
                if (btn.style.display !== "none"){
                    // Update selected button and rerender page
                    console.log(i);
                    selectedBtnIndx = i;
                    _rerenderCalendar();
                }
            });

            return btnWrapper;
        }

        const daysGrid = document.createElement("div");
        daysGrid.classList.add("days-grid");

        // Add all buttons to the grid
        for (let i = 0; i < ROWS; i++){
            const daysRow = document.createElement("div");
            daysRow.classList.add("days-row");
            for (let j = 0; j < COLS; j++){
                // Create new day button and add it to the global button tracker
                const btnWrapper = _createSingleDayBtnWrapper(COLS * i + j);
                daysRow.appendChild(btnWrapper);
                allDayBtnsArray.push(btnWrapper.firstChild);
            }
            daysGrid.appendChild(daysRow);
        }

        return daysGrid;
    }

    function _rerenderCalendar(){
        // Render current paragraph date
        const monthName = currentCalendarViewDate.toLocaleDateString("default", {month: "long"});
        const year = currentCalendarViewDate.getFullYear();
        currentDayParagraph.textContent = monthName + " " + year;

        // Render all buttons
        const startWeekDay = currentCalendarViewDate.getDay();
        console.log(currentCalendarViewDate);
        const numDaysInMonth = _computeNumDaysInMonth(currentCalendarViewDate.getFullYear(), currentCalendarViewDate.getMonth());
        for (let i = 0; i < ROWS * COLS; i++){
            const btn = allDayBtnsArray[i];
            if (i >= startWeekDay && i < startWeekDay + numDaysInMonth){
                btn.style.display = "block";
                btn.textContent = (i - startWeekDay + 1);
            }
            else {
                btn.style.display = "none";
                btn.textContent = "";
            }

            if (selectedBtnIndx !== null && i === selectedBtnIndx){
                btn.style.backgroundColor = "#0d7ff2";
            }
            else{
                btn.style.backgroundColor = "#fff";
            }
        }
    }

    /**
     * @param {Number} year 
     * @param {Number} month 
     * @returns number of days in this year and month
     */
    function _computeNumDaysInMonth(year, month){
        return new Date(year, month + 1, 0).getDate();
    }

    return {
        createCalendarUI: createCalendarUI,
        getUserChosenDate: getUserChosenDate,
    };
})();

export default Calendar;
