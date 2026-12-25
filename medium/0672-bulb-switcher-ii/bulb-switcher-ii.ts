function flipLights(n: number, presses: number): number {
    if (presses === 0) return 1;

    if (n === 1) {
        return 2;
    } else if (n === 2) {
        return presses === 1 ? 3 : 4;
    } else {
        if (presses === 1) return 4;
        if (presses === 2) return 7;
        return 8;
    }
};