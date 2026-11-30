class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n) {
        const map = new Map();

        let start = n;
        while (start * start > n) {
            start--;
        }

        const dfs = (index, num, count) => {
            // console.log({index, num, count});
            if (num === 0) {
                return count;
            }
            
            if (index < 1 || num < 0) {
                return Infinity;
            }

            if (map.has(`${index} ${num}`)) {
                return map.get(`${index} ${num}`);
            }

            const left = dfs(index, num - (index * index), count + 1);
            const right = dfs(index - 1, num, count);

            const result = Math.min(right, left);
            map.set(`${index} ${num}`, result);

            return result;
        }

        return dfs(start, n, 0);
    }
}
