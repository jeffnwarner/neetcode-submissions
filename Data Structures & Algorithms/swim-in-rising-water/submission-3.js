class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid) {
        const minHeap = [null];

        const pushHeap = (num, row, col) => {
            minHeap.push([num, row, col]);
            let index = minHeap.length - 1;
            let half = Math.floor(index / 2);

            while (index > 1 && minHeap[index][0] < minHeap[half][0]) {
                const temp = minHeap[index];
                minHeap[index] = minHeap[half];
                minHeap[half] = temp;

                index = half;
                half = Math.floor(index / 2);
            }
        }

        const popHeap = () => {
            const result = minHeap[1];
            minHeap[1] = minHeap[minHeap.length - 1];
            minHeap.pop();
            let index = 1;

            while (index * 2 < minHeap.length) {
                let right = [Infinity, 0, 0];
                if (index * 2 + 1 < minHeap.length) {
                    right = minHeap[index * 2 + 1];
                }

                const left = minHeap[index * 2];
                const temp = minHeap[index];

                if (right[0] < left[0] && temp[0] > right[0]) {
                    minHeap[index * 2 + 1] = temp;
                    minHeap[index] = right;
                    index = index * 2 + 1;
                } else if (temp[0] > left[0]) {
                    minHeap[index * 2] = temp;
                    minHeap[index] = left;
                    index = index * 2;
                } else {
                    break;
                }
            }

            return result;
        }

        pushHeap(grid[0][0], 0, 0);
        const visited = new Set();
        let result = Infinity;

        while (minHeap.length > 1) {
            const [time, row, col] = popHeap();
            // console.log({time, row, col});
            // console.log({minHeap});

            visited.add(`${row} ${col}`);
            if (row === grid.length - 1 && col === grid[0].length - 1) {
                return Math.min(result, time);
            }

            const directions = [[row - 1, col], [row + 1, col], [row, col - 1], [row, col + 1]];

            directions.forEach(([newRow, newCol]) => {
                if (newRow >= 0 && newRow < grid.length 
                    && newCol >= 0 && newCol < grid[0].length 
                    && !visited.has(`${newRow} ${newCol}`)) {
                    pushHeap(Math.max(time, grid[newRow][newCol]), newRow, newCol);
                }
            });
            // console.log({minHeap});
        }

        return result;
    }
}
