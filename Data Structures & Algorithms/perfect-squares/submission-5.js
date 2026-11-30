class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n) {
        const map = new Map();

        let start = Math.floor(Math.sqrt(n));

        const dfs = (index, num) => {
            // console.log({index, num, count});
            if (num === 0) {
                return 0;
            }
            
            if (index < 1 || num < 0) {
                return Infinity;
            }

            if (map.has(`${index} ${num}`)) {
                return map.get(`${index} ${num}`);
            }

            index = Math.min(index, Math.floor(Math.sqrt(num)))

            const left = 1 + dfs(index, num - (index * index));
            const right = dfs(index - 1, num);

            const result = Math.min(right, left);
            map.set(`${index} ${num}`, result);

            return result;
        }

        return dfs(start, n, 0);
    }
}
