// Union-find template
class UnionFind {
    parent: number[];
    size: number[];
    n: number;
    // Current number of connected components
    setCount: number;

    constructor(n: number) {
        this.n = n;
        this.setCount = n;
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.size = new Array(n).fill(1);
    }

    findset(x: number): number {
        if (this.parent[x] !== x) {
            this.parent[x] = this.findset(this.parent[x]);
        }
        return this.parent[x];
    }

    unite(x: number, y: number): boolean {
        x = this.findset(x);
        y = this.findset(y);
        if (x === y) {
            return false;
        }
        if (this.size[x] < this.size[y]) {
            [x, y] = [y, x];
        }
        this.parent[y] = x;
        this.size[x] += this.size[y];
        this.setCount--;
        return true;
    }

    connected(x: number, y: number): boolean {
        x = this.findset(x);
        y = this.findset(y);
        return x === y;
    }
}

function friendRequests(
    n: number,
    restrictions: number[][],
    requests: number[][],
): boolean[] {
    const uf = new UnionFind(n);
    const ans: boolean[] = [];
    for (const req of requests) {
        const x = uf.findset(req[0]),
            y = uf.findset(req[1]);
        if (x !== y) {
            let check = true;
            for (const res of restrictions) {
                const u = uf.findset(res[0]),
                    v = uf.findset(res[1]);
                if ((x === u && y === v) || (x === v && y === u)) {
                    check = false;
                    break;
                }
            }
            if (check) {
                ans.push(true);
                uf.unite(x, y);
            } else {
                ans.push(false);
            }
        } else {
            ans.push(true);
        }
    }
    return ans;
}