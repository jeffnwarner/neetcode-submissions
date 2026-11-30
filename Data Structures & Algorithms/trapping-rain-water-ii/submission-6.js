class Solution {
    /**
     * @param {number[][]} heightMap
     * @return {number}
     */
    trapRainWater(heightMap) {
        if (heightMap.length <= 2) {
            return 0;
        }

        const minHeap = [null];
        const pushHeap = (num, row, col) => {
            minHeap.push([num, row, col]);
            let index = minHeap.length - 1;
            let half = Math.floor(index / 2);
            // console.log({index, half});

            while (index > 1 && minHeap[index][0] < minHeap[half][0]) {
                const temp = minHeap[index];
                minHeap[index] = minHeap[half];
                minHeap[half] = temp;
                index = half;
                half = Math.floor(index / 2);
            }
        } 

        const popHeap = () => {
            const popped = minHeap[1];
            minHeap[1] = minHeap[minHeap.length - 1];
            minHeap.pop();
            let index = 1;

            while(index * 2 < minHeap.length) {
                let right = [Infinity, -1, -1];
                if (index * 2 + 1 < minHeap.length) {
                    right = minHeap[index * 2 + 1];
                }

                const left = minHeap[index * 2];
                const temp = minHeap[index];
                if (right[0] < left[0] && minHeap[index][0] > right[0]) {
                    minHeap[index] = right;
                    minHeap[index * 2 + 1] = temp;
                    index = index * 2 + 1;
                } else if (left[0] <= right[0] && minHeap[index][0] > left[0]) {
                    minHeap[index] = left;
                    minHeap[index * 2] = temp;
                    index = index * 2;
                } else {
                    break;
                }
            }

            return popped;
        }

        for (let i = 0; i < heightMap.length; i++) {
            for (let j = 0; j < heightMap[0].length; j++) {
                if (i === 0 || i === heightMap.length - 1 || j === 0 || j === heightMap[0].length - 1) {
                    pushHeap(heightMap[i][j], i, j);
                }
            }
        }

        let result = 0;
        // console.log({minHeap});
        while (minHeap.length > 1) {
            const [height, row, col] = popHeap();
            if (heightMap[row][col] === -1) {
                continue;
            }

                result += height - heightMap[row][col];
            heightMap[row][col] = -1;
            // console.log({height, row, col, maxHeight, result});
            
            if (row > 0 && heightMap[row - 1][col] !== -1) {
                pushHeap(Math.max(height, heightMap[row - 1][col]), row - 1, col)
            } 

            if (row < heightMap.length - 1 && heightMap[row + 1][col] !== -1) {
                pushHeap(Math.max(height, heightMap[row + 1][col]), row + 1, col);
            }

            if (col > 0 && heightMap[row][col - 1] !== -1) {
                pushHeap(Math.max(height, heightMap[row][col - 1]), row, col - 1);
            }

            if (col < heightMap[0].length - 1 && heightMap[row][col + 1] !== -1) {
                pushHeap(Math.max(height, heightMap[row][col + 1]), row, col + 1);
            }

        }

        return result;
    }
}
