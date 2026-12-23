function appealSum(s: string): number {
    const last: number[] = new Array(26).fill(-1);
    const n = s.length;
    let ans = 0;

    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        ans += (i - last[c]) * (n - i);
        last[c] = i;
    }
    
    return ans;
}