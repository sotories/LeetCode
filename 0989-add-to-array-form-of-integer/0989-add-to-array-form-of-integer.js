/**
 * @param {number[]} num
 * @param {number} k
 * @return {number[]}
 */
var addToArrayForm = function (num, k) {
    const result = [];
    let i = num.length - 1;
    // [2,7,4]
    // 255

    while (i >= 0 || k > 0) {
        if (i >= 0) k += num[i--];

        result.unshift(k % 10)
        k = Math.floor(k / 10)

    }
    return result
};