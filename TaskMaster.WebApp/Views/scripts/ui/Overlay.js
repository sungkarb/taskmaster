const Overlay = function(){
    this._overlayDom = (() => {
        const overlay = document.createElement("div");
        overlay.classList.add("overlay");
        return overlay;
    })();

    /**
     * Gets an overlay
     * 
     * @returns {HTMLDivElement} overlay object to append to the body element
     */
    this.getOverlayDom = function(){
        return this._overlayDom;
    }
}

export default Overlay;
