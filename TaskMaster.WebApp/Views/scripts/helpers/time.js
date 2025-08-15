/**
 * Time conversion functions
 */
const TimeHelpers = (function(){
    /**
     * Computes difference between two times
     * 
     * @param {Date} date1 - first date
     * @param {Date} date2 - second date
     * @returns {int} number of miliseconds between them
     */
    const computeTimeDifference = function(date1, date2){
        return date1.getTime() - date2.getTime();
    }

    /**
     * Converts from hours to miliseconds
     * 
     * @param {int} hours - number of hours
     * @returns {int} miliseconds
     */
    const computeMilisecondsInHours = function(hours){
        return hours * 3600 * 1000;
    }

    /**
     * Converts from days to miliseconds
     * 
     * @param {int} days - number of days 
     * @returns {int} miliseconds
     */
    const computeMilisecondsInDays = function(days){
        return days * 24 * 3600 * 1000;
    }

    /**
     * Computes number of days in the miliseconds and floors the value
     * 
     * @param {int} miliseconds - number of miliseconds
     * @returns {int} days
     */
    const computeDaysInMiliseconds = function(miliseconds){
        return Math.floor(miliseconds / (1000 * 3600 * 24));
    }   

    return {
        computeTimeDifference: computeTimeDifference,
        computeMilisecondsInHours: computeMilisecondsInHours,
        computeMilisecondsInDays: computeMilisecondsInDays,
        computeDaysInMiliseconds: computeDaysInMiliseconds
    };
})();

export default TimeHelpers;
