import BasePopup from "./BasePopup.js";

const FailPopup = function(){
    this._createPopupImage = function(){
        const markWrapper = document.createElement("div");
        markWrapper.classList.add("popup-mark");
        markWrapper.classList.add("red-mark");

        const mark = document.createElement("i");
        mark.classList.add("bx");
        mark.classList.add("bx-x");

        markWrapper.appendChild(mark);
        return markWrapper;
    }

    this._createPopupBtn = function(){
        const btn = document.createElement("button");
        btn.classList.add("dark-red-btn");
        btn.classList.add("full-width");
        return btn;
    }

    // Inherit all main menthods
    BasePopup.call(this);
}

export default FailPopup;
