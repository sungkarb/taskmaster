import DropDownItem from "./DropDownItem.js"

/**
 * Abstract class for all dropdown menus
 * 
 * @param {HTMLElement} htmlDom - html element to which menu is attached
 * @param {DropDownItem[]} itemArray - array of objects containing enity id and respective name
 */
const BaseDropDown = function(htmlDom, itemArray){
    this.itemArray = itemArray;
    this.htmlDom = htmlDom;

    // Controls which button user has clicked and what information is stored
    // in them
    this._userChoiseId = null;
    this._userChoiseBtnIndx = null;
    this._allBtns = [];

    // Stores reference to the created dropdown menu
    this._dropdownDiv = null;

    /**
     * Main method to retrieve an instance of dropdown menu
     * 
     * @returns {HTMLDivElement} dropdown menu
     */
    this.getDropDownDom = function(){
        if (this._dropdownDiv === null){
            this._dropdownDiv = this._generateDropDown();
        }
        return this._dropdownDiv;
    }

    /**
     * Gets the user selected option in dropdown men
     * 
     * @returns {int} chosen item id or null if nothing was chosen
     */
    this.getUserChoiceId = function(){
        return this._userChoiseId;
    }

    /**
     * Abstract method that should be overwritten by implementing classes
     * 
     * @param {string} str - string which will appear on dom elemenet 
     */
    this._setHtmlDomText = function(str){
        throw new Error("Method should be implemented!");
    }

    /**
     * Function that creates a dropdown menu with all basic functionality.
     * Should run only once
     * 
     * @returns {HTMLDivElement} dropdown menu
     */
    this._generateDropDown = function(){
        const dropdownMenu = document.createElement("div");
        dropdownMenu.classList.add("dropdown-menu");
        dropdownMenu.style.display = "none";
        dropdownMenu.style.top = (this.htmlDom.getBoundingClientRect().height + 10) + "px";

        for (let i = 0; i < this.itemArray.length; i++){
            const {id, itemName} = this.itemArray[i];

            const dropdownOption = document.createElement("button");
            dropdownOption.classList.add("dropdown-option");
            dropdownOption.textContent = itemName;

            // Add this new button to both dropdown menu and global array of btns
            dropdownMenu.appendChild(dropdownOption);
            this._allBtns.push(dropdownOption);

            // Attach event to make it active
            dropdownOption.addEventListener("click", (e) => {
                // Make current button active, disactivate previous active button, update global variables
                if (this._userChoiseId !== null){
                    this._allBtns[this._userChoiseBtnIndx].classList.remove("dropdown-option-active");
                }
                dropdownOption.classList.add("dropdown-option-active");
                this._userChoiseId = id;
                this._userChoiseBtnIndx = i;
                console.log(this._userChoiseId);

                // Update input value and let input retain its focus
                this._setHtmlDomText(itemName);
            });
        }

        return dropdownMenu;
    }
};

export default BaseDropDown;
