var maxProduct = function (nums) {
    let mx = 0;
    let mx2 = 0;
    for (const x of nums) {
        const v = Math.abs(x);
        if (v > mx) {
            mx2 = mx;
            mx = v;
        } else if (v > mx2) {
            mx2 = v;
        }
    }
    return mx * mx2 * 100000;
};