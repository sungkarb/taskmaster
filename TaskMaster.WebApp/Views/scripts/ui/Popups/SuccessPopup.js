import BasePopup from "./BasePopup.js";

const SuccessPopup = function(){
    // Implement all abstract methods
    this._createPopupImage = function(){
        const markWrapper = document.createElement("div");
        markWrapper.classList.add("popup-mark");
        markWrapper.classList.add("green-mark");

        const mark = document.createElement("i");
        mark.classList.add("bx");
        mark.classList.add("bx-check");

        markWrapper.appendChild(mark);
        return markWrapper;
    }

    this._createPopupBtn = function(){
        const btn = document.createElement("button");
        btn.classList.add("green-btn");
        btn.classList.add("full-width");
        return btn;
    }

    // Inherit all main menthods
    BasePopup.call(this);
}

export default SuccessPopup;
