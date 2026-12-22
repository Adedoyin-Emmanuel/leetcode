function minDeletion(s: string, k: number): number {
    const cnt: number[] = new Array(26).fill(0);
    for (const c of s) {
        cnt[c.charCodeAt(0) - 97]++;
    }
    cnt.sort((a, b) => a - b);
    let sum = 0;
    for (let i = 0; i < 26 - k; i++) {
        sum += cnt[i];
    }
    return sum;
}