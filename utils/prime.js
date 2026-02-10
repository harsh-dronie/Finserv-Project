/**
 * Checks if a number is prime.
 * @param {number} num
 * @returns {boolean}
 */
const isPrime = (num) => {
    if (num <= 1 || !Number.isInteger(num)) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;

    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
};

/**
 * Filters prime numbers from an array of integers.
 * @param {number[]} arr
 * @returns {number[]}
 */
const filterPrimes = (arr) => {
    if (!Array.isArray(arr)) return [];
    return arr.filter(num => typeof num === 'number' && isPrime(num));
};

module.exports = filterPrimes;
