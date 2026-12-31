function findCenter(edges: number[][]): number {
    const set = new Set()

	for (const [u, v] of edges) {
		if (set.has(u)) {
			return u
		}

		if (set.has(v)) {
			return v
		}

		set.add(u)
		set.add(v)
	} 
};