const getTheTitles = function(objArr) {
    let titleArr = [];

    for (let obj of objArr) {
        titleArr.push(obj.title);
    }

    return titleArr;
};

// Do not edit below this line
module.exports = getTheTitles;
