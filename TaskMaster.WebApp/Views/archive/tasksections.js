/**
     * Creates a fade in animation for specific section
     * 
     * @param {Number} i - section id to press
     * @param {HTMLDivElement[]} sections - array of sections
    const _attachFadeInAnimation = (i, sections) => {
        const [taskSection, projectSection] = sections;
        const [zeroOpacity, fullOpacity] = [0, 1];

        let startTime = null;
        function animate(timeStamp){
            if (startTime === null){
                taskSection.style.display = i === 0 ? "block" : "none";
                projectSection.style.display = i === 0 ? "none" : "block";
                startTime = timeStamp;
            }

            const delta = (timeStamp - startTime) / DURATION;
            let newTaskOpacity = null;
            let newProjectOpacity = null;
            if (i === 0){
                newTaskOpacity = _computeNewValueFromDelta(parseFloat(taskSection.style.opacity), fullOpacity, delta);
                newProjectOpacity = _computeNewValueFromDelta(parseFloat(projectSection.style.opacity), zeroOpacity, delta);
            }
            else {
                newTaskOpacity = _computeNewValueFromDelta(parseFloat(taskSection.style.opacity), zeroOpacity, delta);
                newProjectOpacity = _computeNewValueFromDelta(parseFloat(projectSection.style.opacity), fullOpacity, delta);
            }

            taskSection.style.opacity = newTaskOpacity + "";
            projectSection.style.opacity = newProjectOpacity + "";

            if ((i === 0 && !_compareFloats(newTaskOpacity, fullOpacity)) || (i === 1 && !_compareFloats(newTaskOpacity, zeroOpacity))){
                requestAnimationFrame(animate);
            }
        }

        return animate;
    }
    */