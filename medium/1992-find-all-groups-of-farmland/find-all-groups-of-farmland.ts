function findFarmland(land: number[][]): number[][] {
    const rows = land.length, cols = land[0].length;
    const ans: number[][] = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (land[r][c]) {  // the top left corner of a new field
                let r2 = r, c2 = c;
                for (; r2 < rows && land[r2][c]; r2++) {
                    for (c2 = c; c2 < cols && land[r2][c2]; c2++) {
                        land[r2][c2] = 0;
                    }
                }
                ans.push([r, c, r2 - 1, c2 - 1]);
            }
        }
    }
    return ans;
};