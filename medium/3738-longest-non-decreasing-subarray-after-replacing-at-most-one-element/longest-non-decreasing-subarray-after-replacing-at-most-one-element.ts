function longestSubarray(nums: number[]): number {
    const n = nums.length;
    let ans = 1,
        pre = 0;
    let l = 0;
    while (l < n) {
        let r = l;
        while (r + 1 < n && nums[r] <= nums[r + 1]) {
            r++;
        }
        const length = r - l + 1;
        ans = Math.max(ans, Math.min(n, length + 1));
        if (
            l > 0 &&
            (pre === 1 ||
                length === 1 ||
                nums[l - 2] <= nums[l] ||
                nums[l - 1] <= nums[l + 1])
        ) {
            ans = Math.max(ans, pre + length);
        }
        pre = length;
        l = r + 1;
    }
    return ans;
}