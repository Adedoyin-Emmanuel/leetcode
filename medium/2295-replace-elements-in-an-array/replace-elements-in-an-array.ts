function arrayChange(nums: number[], operations: number[][]): number[] {
    const n = nums.length;
    const pos = new Map<number, number>();
    for (let i = 0; i < n; i++) {
        pos.set(nums[i], i);
    }

    for (const [x, y] of operations) {
        const index = pos.get(x)!;
        nums[index] = y;
        pos.delete(x);
        pos.set(y, index);
    }

    return nums;
}