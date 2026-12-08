function minimumAverageDifference(nums: number[]): number {
    const n = nums.length;
    let rightSum = 0;
    for (let i = 0; i < n; i++) {
        rightSum += nums[i];
    }

    let leftSum = 0;
    let minDiff = Infinity;
    let bestIndex = 0;

    for (let i = 0; i < n; i++) {
        leftSum += nums[i];
        rightSum -= nums[i];

        const leftAvg = Math.floor(leftSum / (i + 1));
        const rightAvg = (i === n - 1) ? 0 : Math.floor(rightSum / (n - 1 - i));
        const diff = Math.abs(leftAvg - rightAvg);

        if (diff < minDiff) {
            minDiff = diff;
            bestIndex = i;
        }
    }

    return bestIndex;
}