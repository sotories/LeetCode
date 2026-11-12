/**
 * @param {number[]} num
 * @param {number} k
 * @return {number[]}
 */
var addToArrayForm = function (num, k) {
    let newK = k
    num.reverse();
    const kArr = []
    while (newK > 0) {
        kArr.push(newK % 10)
        newK = Math.floor(newK / 10)
    }
    const result = []
    let up = 0;

    for (let i = 0; i < Math.max(num.length, kArr.length); i++) {
        const sum = (num[i] ?? 0) + (kArr[i] ?? 0) + up
        up = 0;
        if (sum >= 10) {
            up = 1;
            result.push(sum - 10)
        } else {
            result.push(sum)
        }
    }

    if (up > 0) {
        result.push(up)
    }

    return result.reverse()

};