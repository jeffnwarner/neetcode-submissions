class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number[][]}
     */
    findCriticalAndPseudoCriticalEdges(n, edges) {
        const critical = [];
        const pseudo = [];
        let parents = new Array(n).fill().map((element, index) => index);
        let ranks = new Array(n).fill(0);

        const unionFind = (node) => {
            if (parents[node] !== node) {
                parents[node] = unionFind(parents[node]);
            }

            return parents[node];
        }

        const unionJoin = (nodeA, nodeB) => {
            const parentA = unionFind(nodeA);
            const parentB = unionFind(nodeB);

            if (parentA === parentB) {
                return false;
            }

            if (ranks[parentA] > ranks[parentB]) {
                parents[parentB] = parentA;
                ranks[parentA] += ranks[parentB];
            } else if (ranks[parentB] > ranks[parentA]) {
                parents[parentA] = parentB;
                ranks[parentB] += ranks[parentA];
            } else {
                parents[parentA] = parentB;
                ranks[parentB] += 1;
            }

            return true;
        }

        for (let i = 0; i < edges.length; i++) {
            edges[i].push(i);
        }

        edges.sort((a, b) => a[2] - b[2]);

        let minWeight = 0;
        for (let i = 0; i < edges.length; i++) {
            const [pointA, pointB, cost, index] = edges[i];

            if (unionJoin(pointA, pointB)) {
                minWeight += cost;
            }
        }

        for (let i = 0; i < edges.length; i++) {
            const [pointA, pointB, cost, index] = edges[i];

            let currWeight = 0;
            let numJoins = 0;
            parents = new Array(n).fill().map((element, index) => index);
            ranks = new Array(n).fill(0);

            for (let j = 0; j < edges.length; j++) {
                if (i === j) {
                    continue;
                }
                const [nextA, nextB, nextCost, nextIndex] = edges[j];

                if (unionJoin(nextA, nextB)) {
                    numJoins++;
                    currWeight += nextCost;
                }
            }

            if (minWeight < currWeight || numJoins !== n - 1) {
                critical.push(index);
                continue;
            } 
            
            currWeight = cost;
            parents = new Array(n).fill().map((element, index) => index);
            ranks = new Array(n).fill(0);

            unionJoin(pointA, pointB);
            for (let j = 0; j < edges.length; j++) {
                if (i === j) {
                    continue;
                }
                const [nextA, nextB, nextCost, nextIndex] = edges[j];

                if (unionJoin(nextA, nextB)) {
                    numJoins++;
                    currWeight += nextCost;
                }
            }
            
            if (minWeight === currWeight) {
                pseudo.push(index);
            }
        }

        return [critical, pseudo];
    }
}
