import BaseDropDown from "./BaseDropDown.js";
import DropDownItem from "./DropDownItem.js";

/**
 * Craetes a status drop down for the button
 * 
 * @param {HTMLButtonElement} btnDom - button element to which to attach dropdown
 * @param {DropDownItem[]} itemArray - array of objects containing enity id and respective name
 */
const StatusDropDown = function(btnDom, itemArray){
    // Inherit all properties from base class
    BaseDropDown.call(this, btnDom, itemArray);

    // Implement setter for the button text
    this._setHtmlDomText = function(str){
        btnDom.textContent = str;
    }

    // Generate dropdown at this point
    this.getDropDownDom();

    // Add event handlers to show and hide drop down
    btnDom.addEventListener("click", (e) => {
        if (this._dropdownDiv.style.display === "block"){
            this._dropdownDiv.style.display = "none";
        }
        else {
            this._dropdownDiv.style.display = "block";
        }
    });

    for (let i = 0; i < this._allBtns.length; i++){
        const btnOption = this._allBtns[i];
        btnOption.addEventListener("click", (e) => {
            this._dropdownDiv.style.display = "none";
        });
    }
}

export default StatusDropDown;
