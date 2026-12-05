function resultingString(s: string): string {
    const st: string[] = [];
    for (const c of s) {
        if (st.length > 0) {
            const d = Math.abs(
                st[st.length - 1].charCodeAt(0) - c.charCodeAt(0),
            );
            if (d === 1 || d === 25) {
                st.pop();
                continue;
            }
        }
        st.push(c);
    }
    return st.join("");
}