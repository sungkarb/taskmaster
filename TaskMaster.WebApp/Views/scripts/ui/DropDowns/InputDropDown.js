import BaseDropDown from "./BaseDropDown.js";

/**
 * Class for input drop down menu
 * 
 * @param {HTMLInputElement} inputDom - input element that allows for filtering of options
 * @param {DropDownItem[]} itemArray - array of objects containing enity id and respective name
 * @param {HTMLElement} boxImg - image of carrot that input element controls
 */
const InputDropDown = function(inputDom, itemArray, boxImg){
    // Inherit from base drop down
    BaseDropDown.call(this, inputDom, itemArray);

    const carrotDownClass = "bx-chevron-down";
    const carrotUpClass = "bx-chevron-up"

    // Implement setting of input value on button click
    this._setHtmlDomText = function(str){
        this.htmlDom.value = str;
        this.htmlDom.focus();
    }

    // Generate drop down at this point
    this.getDropDownDom();

    /**
     * Filters project options based on prefix
     * 
     * @param {string} prefix - prefix with which all valid options must start
     */
    this._rerenderDropDown = function(prefix){
        /**
         * Checks if a word starts with prefix
         * 
         * @param {string} prefix 
         * @param {string} word 
         * @returns {boolean} true if word starts with this prefix and false otherwise
         */
        const _checkPrefixWord = (prefix, word) => {
            if (word === null || prefix === null || prefix.length > word.length){
                return false;
            }

            for (let i = 0; i < prefix.length; i++){
                if (prefix[i] !== word[i]){
                    return false;
                }
            }

            return true;
        }
        
        let visibleBtnsCount = 0;
        for (let i = 0; i < this.itemArray.length; i++){
            const button = this._allBtns[i]; 
            const {itemName} = this.itemArray[i];

            if (_checkPrefixWord(prefix.toLocaleLowerCase(), itemName.toLocaleLowerCase())){
                button.style.display = "block";
                visibleBtnsCount += 1;
            }
            else {
                button.style.display = "none";
            }
        }

        if (visibleBtnsCount === 0){
            this._dropdownDiv.style.display = "none";
        }
        else {
            this._dropdownDiv.style.display = "block";
        }
    };

    /**
     * Simulates button click on dropdown for appropriate dropdown item
     * 
     * @param {Number} itemId 
     */
    this.markDropDown = function(itemId){
        // Get index of the button we need to click
        for (let i = 0; i < itemArray.length; i++){
            if (itemArray[i].id === itemId){
                this._userChoiseId = itemId;
                this._userChoiseBtnIndx = i;
                this._allBtns[this._userChoiseBtnIndx].classList.add("dropdown-option-active");
                this._setHtmlDomText(itemArray[i].itemName);
                console.log(this._userChoiseId);
                break;
            }
        }
    };

    // Now attach some event handlers for the input box
    this.htmlDom.addEventListener("focus", (e) => {
        // Make carrot go up
        boxImg.classList.remove(carrotDownClass);
        boxImg.classList.add(carrotUpClass);

        // Show drop down div
        this._dropdownDiv.style.display = "block";

        // Make sure that all options are visible
        this._rerenderDropDown("");
    });

    this.htmlDom.addEventListener("blur", (e) => {
        // Check that we can be inside of a dropdown menu
        if (this._dropdownDiv.contains(e.relatedTarget)){
            return;
        }
        console.log(this._userChoiseId);


        // Make carrot go down
        boxImg.classList.remove(carrotUpClass);
        boxImg.classList.add(carrotDownClass);

        // Make sure that all options are visible
        this._rerenderDropDown("");

        // Hide drop down div
        this._dropdownDiv.style.display = "none";

        // Remove previous styling if any
        if (this._userChoiseId !== null){
            this._allBtns[this._userChoiseBtnIndx].classList.remove("dropdown-option-active");
        }

        // If user didn't select some option, make sure that input will be empty
        if (this._userChoiseId === null){
            this.htmlDom.value = "";
        }
    })

    this.htmlDom.addEventListener("input", (e) => {
        // Get what user inputed and filter out options
        this._userChoiseId = null;
        this._userChoiseBtnIndx = null;
        const userInput = this.htmlDom.value;
        this._rerenderDropDown(userInput);
    });
}

export default InputDropDown;
