const removeFromArray = function(arr, ...rest) {
    for (let i = 0; i < rest.length; i++) {
        console.log(rest[i]);
        arr = arr.filter((item) => rest[i] !== item);
    }

    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
