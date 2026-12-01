class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const minHeap = [null];

        const pushHeap = (cost, pointA, pointB) => {
            minHeap.push([cost, pointA, pointB]);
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
                let right = [Infinity, [], []];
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

        const visited = new Set();

        const addWeights = (pointA, currDistance, isOrigin) => {
            for (let i = 0; i < points.length; i++) {
                const pointB = points[i];
        
                if (((pointB[0] !== pointA[0] || pointB[1] !== pointA[1]) && !visited.has(`${pointB}`)) || isOrigin) {
                    const distance = Math.abs(pointB[0] - pointA[0]) + Math.abs(pointB[1] - pointA[1]);
                    pushHeap(distance + currDistance, pointA, pointB);
                }
            }
        }

        // addWeights([0, 0], 0, true);
        // const firstPoint = popHeap();
        // // console.log({firstPoint});
        // while (minHeap.length > 1) {
        //     popHeap();
        // }
        
        addWeights(points[0], 0, false);
        visited.add(`${points[0]}`)
        // for (let i = 1; i < minHeap.length; i++) {
        //     const [distance, pointA, pointB] = minHeap[i];
        //     console.log({distance, pointA, pointB});
        // }

        let result = 0;
        while (minHeap.length > 1 && visited.size < points.length) {
            const [distance, pointA, pointB] = popHeap();
            // console.log({distance, pointA, pointB});
            if (visited.has(`${pointB}`)) {
                continue;
            }

            visited.add(`${pointB}`);
            // console.log(visited.size);
            result += distance;

            addWeights(pointB, 0, false);
        }

        return result;
    }
}
