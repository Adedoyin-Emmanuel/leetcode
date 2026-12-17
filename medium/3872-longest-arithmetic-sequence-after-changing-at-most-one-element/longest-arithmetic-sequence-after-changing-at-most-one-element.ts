function longestArithmetic(nums: number[]): number {
    const n = nums.length;

    // pre[i][0]: length, pre[i][1]: common difference
    const pre: number[][] = Array.from({ length: n }, () => [0, 0]);
    const suf: number[][] = Array.from({ length: n }, () => [0, 0]);

    pre[0] = [1, 0];
    let ans = 1;

    for (let i = 1; i < n; i++) {
        const d = nums[i] - nums[i - 1];

        if (i > 1 && pre[i - 1][1] === d) {
            pre[i] = [pre[i - 1][0] + 1, d];
        } else {
            pre[i] = [2, d];
        }

        ans = Math.max(ans, pre[i][0]);
    }

    if (ans === n) {
        return n;
    }
    ans++;

    suf[n - 1] = [1, 0];

    for (let i = n - 2; i >= 0; i--) {
        const d = nums[i + 1] - nums[i];

        if (i < n - 2 && suf[i + 1][1] === d) {
            suf[i] = [suf[i + 1][0] + 1, d];
        } else {
            suf[i] = [2, d];
        }
    }

    for (let i = 1; i < n - 1; i++) {
        const d = nums[i + 1] - nums[i - 1];

        if (d % 2 !== 0) {
            continue;
        }
        const diff = d / 2;

        if (pre[i - 1][1] === diff) {
            ans = Math.max(ans, pre[i - 1][0] + 2);
        }

        if (suf[i + 1][1] === diff) {
            ans = Math.max(ans, suf[i + 1][0] + 2);
        }

        if (pre[i - 1][1] === diff && suf[i + 1][1] === diff) {
            ans = Math.max(ans, pre[i - 1][0] + suf[i + 1][0] + 1);
        }
    }

    return ans;
}