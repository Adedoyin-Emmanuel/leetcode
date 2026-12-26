function toggleLightBulbs(bulbs: number[]): number[] {
    const on = new Array<boolean>(101).fill(false);
    const ans: number[] = [];
    for (const bulb of bulbs) {
        on[bulb] = !on[bulb];
    }
    for (let i = 1; i <= 100; ++i) {
        if (on[i]) {
            ans.push(i);
        }
    }
    return ans;
}