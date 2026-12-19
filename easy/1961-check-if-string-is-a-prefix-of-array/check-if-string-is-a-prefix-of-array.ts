function isPrefixString(s: string, words: string[]): boolean {
    let i = 0;
    const n = s.length;
    for (const word of words) {
        for (const ch of word) {
            if (i < n && ch === s[i]) {
                ++i;
            } else {
                // s ended early or the current character does not match
                return false;
            }
        }
        if (i === n) {
            // The prefix condition is satisfied
            return true;
        }
    }
    // s still has characters left after all words have been traversed
    return false;
}