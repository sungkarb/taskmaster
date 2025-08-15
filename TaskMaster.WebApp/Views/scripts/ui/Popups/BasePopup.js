/**
 * Abstract class that creates a popup window
*/
const BasePopup = function(){
    // Create all main ui of popup
    this._popupImage = this._createPopupImage();
    this._popupHeader = (function(){
        const header = document.createElement("h2");
        header.classList.add("popup-header");
        return header;
    })();

    this._popupMessage = (function(){
        const message = document.createElement("p");
        message.classList.add("light-grey-text");
        message.classList.add("central-text");
        message.classList.add("small-text");
        return message;
    })();
    this._popupBtn = this._createPopupBtn();
    this._popupDiv = null;

    // Private heleper method
    this._createPopupItemWrapper = function(childElement){
        const result = document.createElement("div");
        result.classList.add("popup-item");
        result.appendChild(childElement);
        return result;
    }
    
    // Public methods of the builder 
    this.setPopupHeaderText = function(text){
        this._popupHeader.textContent = text;
        return this;
    }

    this.setPopupMessage = function(text){
        this._popupMessage.textContent = text;
        return this;
    }

    this.setPopupBtnText = function(text){
        this._popupBtn.textContent = text;
        return this;
    }

    this.setBtnEventHandler = function(callback){
        this._popupBtn.addEventListener("click", callback);
        return this;
    }

    this.getPopupDom = function(){
        if (this._popupDiv){
            return this._popupDiv;
        }

        // Create a main popup object
        this._popupDiv = document.createElement("div");
        this._popupDiv.classList.add("popup-window");
        this._popupDiv.appendChild(this._createPopupItemWrapper(this._popupImage));
        this._popupDiv.appendChild(this._createPopupItemWrapper(this._popupHeader));
        this._popupDiv.appendChild(this._createPopupItemWrapper(this._popupMessage));
        this._popupDiv.appendChild(this._createPopupItemWrapper(this._popupBtn));
        return this._popupDiv;
    }

    this._createPopupImage = function(){
        throw new Error();
    }

    this._createPopupBtn = function(){
        throw new Error();
    }
}

export default BasePopup;
