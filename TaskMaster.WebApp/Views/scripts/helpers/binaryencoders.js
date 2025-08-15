const BinaryHelpers = (() => {
    /**
     * Computes base 64 string converted from raw bytes
     * 
     * @param {Uint8Array} bytes - array of bytes
     */
    function uint8ToBase64String(bytes){
        let binaryString = "";
        for (let i = 0; i < bytes.length; i++){
            binaryString += String.fromCharCode(bytes[i]);
        }
        return btoa(binaryString);
    }

    return {
        uint8ToBase64String
    };
})();

export default BinaryHelpers;
