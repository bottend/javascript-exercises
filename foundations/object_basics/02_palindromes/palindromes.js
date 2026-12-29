const palindromes = function (str) {
    str = str.toLowerCase();
    str = str.replace(/[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~]/g, "");
    str = str.replace(/\s+/g, "");
    let reversedStr = str.split("").reverse().join("");

    return str === reversedStr;
};

// Do not edit below this line
module.exports = palindromes;
