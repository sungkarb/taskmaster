const DomControllers = (() => {
    /**
     * Helper function to insert child element at specified indx of 
     * parent dom
     * 
     * @param {HTMLElement} parentDom 
     * @param {HTMLElement} childDom 
     * @param {Number} indx 
     */
    const insertChildAtIdx = (parentDom, childDom, indx) => {
        const length = parentDom.children.length;
        console.log({indx, length});
        if (indx > length){
            return;
        }
        else if (indx === length){
            parentDom.appendChild(childDom);
        }
        else {
            parentDom.insertBefore(childDom, parentDom.children[indx]);
        }
    }

    return {
        insertChildAtIdx: insertChildAtIdx
    };
})();

export default DomControllers;
