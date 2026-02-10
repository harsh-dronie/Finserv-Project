/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
        a %= b;
        [a, b] = [b, a];
    }
    return a;
};

/**
 * @param {number[]} arr
 * @returns {number}
 */
const getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error("Input must be a non-empty array of integers");
    }

    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
        if (result === 1) return 1;
    }
    return Math.abs(result);
};

module.exports = getHCF;
