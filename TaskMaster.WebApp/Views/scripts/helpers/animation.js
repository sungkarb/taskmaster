/**
 * Module responsible for helper animation functions 
 */
const AnimationHelpers = (() => {
    const DURATION = 1000;
    const EPSILON = 0.01;

    /**
     * Compares two floats on equality
     * 
     * @param {Number} a
     * @param {Number} b
     * @returns true if two values close enough and false otherwise
     */
    const compareFloats = (a, b) => {
        return Math.abs(a - b) < EPSILON;
    }

    /**
     * Computes value that should be located at delta's fraction of a distance between
     * [startPosition, endPosition]
     * 
     * @param {Number} startPosition 
     * @param {Number} endPosition 
     * @param {Number} delta 
     * @returns new value based on the progression
     */
    const computeNewValueFromDelta = (startPosition, endPosition, delta) => {
        if (startPosition < endPosition){
            return Math.min(startPosition + delta * (endPosition - startPosition), endPosition);
        }
        else {
            return Math.max(startPosition + delta * (endPosition - startPosition), endPosition);
        }
    }

    /**
     * Adds simple fade in animation to html element
     * 
     * @param {HTMLElement} element 
     * @param {Number} duration - optional parameter that specifies duration of animation
     */
    const attachFadeInAnimation = (element, duration = DURATION) => {
        let startTime = null;
        const fullOpacity = 1;

        function animate(timeStamp){
            if (startTime === null){
                startTime = timeStamp;
            }

            const delta = (timeStamp - startTime) / duration;
            const newOpacity = computeNewValueFromDelta(parseFloat(element.style.opacity), fullOpacity, 1);
            if (!compareFloats(newOpacity, fullOpacity)){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }

    /**
     * Adds simple fade out animation to html element
     * 
     * @param {HTMLElement} element 
     * @param {Number} duration - optional parameter that specifies duration of animation
     */
    const attachFadeOutAnimation = (element, duration = DURATION) => {
        let startTime = null;
        const fullOpacity = 1;

        function animate(timeStamp){
            if (startTime === null){
                startTime = timeStamp;
            }

            const delta = (timeStamp - startTime) / duration;
            const newOpacity = computeNewValueFromDelta(parseFloat(element.style.opacity), fullOpacity, 1);
            if (!compareFloats(newOpacity, fullOpacity)){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }

    /**
     * Creates a slide in animation for the html element
     * 
     * @param {HTMLElement} element
     * @param {Number} targetHeight
     * @param {Number} duration - optional parameter that specifies duration of animation
     */
    const attachSlideInAnimation = (element, targetHeight, duration = DURATION) => {
        let startTime = null;
        const startHeight = element.getBoundingClientRect().height;

        function animate(timeStamp){
            if (startTime === null){
                startTime = timeStamp;
            }

            const delta = (timeStamp - startTime) / duration;
            const newHeight = computeNewValueFromDelta(startHeight, targetHeight, delta);
            element.style.height = newHeight + "px";
            if (!compareFloats(newHeight, targetHeight)){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }

    /**
     * Creates a slide out animation for html element
     * 
     * @param {HTMLElement} element 
     * @param {Number} duration - optional parameter that specifies duration of animation
     */
    const attachSlideOutAnimation = (element, duration = DURATION) => {
        let startTime = null;
        const startHeight = element.getBoundingClientRect().height;
        const endHeight = 0;

        function animate(timeStamp){
            if (startTime === null){
                startTime = timeStamp;
            }

            const delta = (timeStamp - startTime) / duration;
            const newHeight = computeNewValueFromDelta(startHeight, endHeight, delta);
            element.style.height = newHeight + "px";
            if (!compareFloats(newHeight, endHeight)){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }

    return {
        DURATION: DURATION,
        compareFloats: compareFloats,
        computeNewValueFromDelta: computeNewValueFromDelta,
        attachFadeInAnimation: attachFadeInAnimation,
        attachFadeOutAnimation: attachFadeOutAnimation,
        attachSlideInAnimation: attachSlideInAnimation,
        attachSlideOutAnimation: attachSlideOutAnimation,
    };
})();

export default AnimationHelpers;
