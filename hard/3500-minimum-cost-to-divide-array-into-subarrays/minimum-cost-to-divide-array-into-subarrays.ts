function minimumCost(nums: number[], cost: number[], k: number): number {
    const n = nums.length;
    const s = new Array<number>(n + 1).fill(0);
    const c = new Array<number>(n + 1).fill(0);
    for (let i = 0; i < n; ++i) {
        s[i + 1] = s[i] + nums[i];
        c[i + 1] = c[i] + cost[i];
    }

    const f = new Array<number>(n + 1).fill(Infinity);
    f[0] = 0;
    for (let i = 1; i <= n; ++i) {
        for (let j = 0; j < i; ++j) {
            const val = f[j] + s[i] * (c[i] - c[j]) + k * (c[n] - c[j]);
            if (val < f[i]) {
                f[i] = val;
            }
        }
    }
    return f[n];
}