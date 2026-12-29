# Exact five-vertex graph

Vertex indices0..4 correspond to A..E. The ten pairs are enumerated in increasing i,j with i<j. The bit mask0..1023 has bit i set iff that pair is present. No self-loops, directions, weights or extra vertices. Trial color vector contains five integers1..5. A conflict edge has equal endpoint colors.

For each palette size1..5, recursive search visits vertices in A..E order and candidate colors1..k ascending. When vertex i is assigned, reject immediately if a previously assigned neighbor j has the same color. If every vertex is assigned, return that coloring. This enumerates all proper assignments in lexicographic order without skipping a valid extension. Trying palettes ascending yields exact chromatic number and canonical first solution. There are always five vertices, so minimum1 even with no edges. The five-cycle requires3; its trial initially has A–E conflict. The complete graph requires5; the path2.

The independent test enumerates all k⁵ color assignments in numeric base-k order and checks the full edge list; it does not use recursive pruning. For all1024 graphs, distribution is: one graph with chromatic1;375 with2;582 with3;65 with4;one with5. The figures use fixed coordinate positions (120,28),(207,92),(174,195),(66,195),(33,92). Each present edge is a real SVG line between endpoints; intersections create no new vertices. Each node includes exact color number and label; trial conflicts are dashed and listed textually.

Draft and applied snapshots clone the trial array. Distinct valid Apply stores history up to32; Undo restores previous state and draft; Reset clears. No persistence or external data.
