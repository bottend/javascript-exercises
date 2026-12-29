const findTheOldest = function(objArr) {
    let ageArr = [];

    for (let obj of objArr) {
        if (!obj.yearOfDeath) {
            const date = new Date();
            ageArr.push(date.getFullYear() - obj.yearOfBirth);
        } else {
            ageArr.push(obj.yearOfDeath - obj.yearOfBirth);
        }
    }

    let largestAge = ageArr.reduce((largest, current) =>
        (current > largest ? current : largest), ageArr[0]);

    return objArr[ageArr.indexOf(largestAge)];
}

// Do not edit below this line
module.exports = findTheOldest;
