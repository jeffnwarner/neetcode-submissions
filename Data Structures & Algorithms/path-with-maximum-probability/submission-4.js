class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @param {number[]} succProb
     * @param {number} start_node
     * @param {number} end_node
     * @return {number}
     */
    maxProbability(n, edges, succProb, start_node, end_node) {
        const maxHeap = [null];
        const map = new Map();
        const visited = new Set();

        for (let i = 0; i < edges.length; i++) {
            const edge = edges[i];
            const paths = map.get(edge[0]) ?? [];
            paths.push([edge[1], succProb[i]]);
            map.set(edge[0], paths);
            const reversePaths = map.get(edge[1]) ?? [];
            reversePaths.push([edge[0], succProb[i]]);
            map.set(edge[1], reversePaths);
        }

        const pushHeap = (num, path, lastPath) => {
            // console.log({num, path, lastPath})
            maxHeap.push([num, path, lastPath]);
            let index = maxHeap.length - 1;
            let half = Math.floor(index / 2);

            while (index > 1 && maxHeap[index][0] > maxHeap[half][0]) {
                const temp = maxHeap[index];
                maxHeap[index] = maxHeap[half];
                maxHeap[half] = temp;
                index = half;
                half = Math.floor(index / 2);
            }
        }

        const popHeap = () => {
            const result = maxHeap[1];
            maxHeap[1] = maxHeap[maxHeap.length - 1];
            maxHeap.pop();
            let index = 1;

            while (index * 2 < maxHeap.length) {
                let right = [-1, 0, 0];
                if (index * 2 + 1 < maxHeap.length) {
                    right = maxHeap[index * 2 + 1];
                }

                const left = maxHeap[index * 2];
                if (right[0] > left[0] && maxHeap[index][0] < right[0]) {
                    maxHeap[index * 2 + 1] = maxHeap[index];
                    maxHeap[index] = right;
                    index = index * 2 + 1;
                } else if (maxHeap[index][0] < left[0]) {
                    maxHeap[index * 2] = maxHeap[index];
                    maxHeap[index] = left;
                    index = index * 2;
                } else {
                    break;
                }
            }

            return result;
        }

        pushHeap(1, start_node, start_node);

        while (maxHeap.length > 1) {
            // console.log({maxHeap});
            const [prob, edge, lastEdge] = popHeap();

            if (edge === end_node) {
                return prob;
            }

            if (visited.has(`${edge}, ${lastEdge}`)) {
                continue;
            }

            visited.add(`${edge}, ${lastEdge}`);

            const nextEdges = map.get(edge) ?? [];
            // console.log({prob, edge});

            nextEdges.forEach(([nextEdge, nextSucc]) => {
                // console.log({nextEdge, nextSucc})
                pushHeap(nextSucc * prob, nextEdge, edge);
            })
        }

        return 0;
    }
}
