class Solution {
    /**
     * @param {<Array<number>} profit
     * @param {<Array<number>} weight
     * @param {number} capacity
     * @returns {number}
     */
    maximumProfit(profit, weight, capacity) {
        const map = new Map();

        const dfs = (index, currWeight) => {
            // console.log({index, currWeight});
            if (currWeight < 0) {
                return -1;
            }
            if (currWeight === 0 || index === profit.length) {
                return 0;
            }

            if (map.has(`${index} ${currWeight}`)) {
                return map.get(`${index} ${currWeight}`);
            }

            const right = dfs(index + 1, currWeight);
            let left = dfs(index + 1, currWeight - weight[index]);
            left = left >= 0 ? left + profit[index] : left;

            const result = Math.max(left, right);

            map.set(`${index} ${currWeight}`, result);

            return result;
        }

        return dfs(0, capacity, 0);
    }
}
