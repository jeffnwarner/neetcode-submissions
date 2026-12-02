class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        // console.log({x, n});
        const isNegative = n < 0;
        n = isNegative ? n * -1 : n;
        if (n === 0) {
            return 1;
        }
        if (n === 1) {
            return isNegative ? 1 / x : x;
        }
        if (n === 2) {
            return isNegative ? 1 / (x * x) : x * x;
        }

        let result = x;
        let count = 1;
        while (count * 2 <= n) {
            result = result * result;
            count = count * 2;
            // console.log({result, count})
        }
        if (count < n) {
            result *= this.myPow(x, n - count);
        }

        if (isNegative) {
            return 1 / result;
        }

        return result;
    }
}
