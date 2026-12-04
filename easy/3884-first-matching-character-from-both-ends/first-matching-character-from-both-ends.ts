function firstMatchingIndex(s: string): number {
    const length = s.length;

    for(let i = 0; i <= length / 2; i++){
        if(s[i] === s[length - 1 - i]){
            return i;
        }
    }

    return -1;
};