# Graph Colour Register

A local finite graph-theory workbench for exactly five fictional vertices. Toggle the ten possible undirected edges, explore a trial color assignment and compare it with the exact minimum coloring. No real network, scheduling system or security analysis is modeled.

![Original colored vertex illustration](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/graph-colour-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Explore the graph
The vertices A–E are distinct and always present, even if isolated. Each of the ten unordered pairs has a native checkbox. Each vertex independently has a native trial color selector from1 to5. The draft minimum diagram and exact receipt update as controls change. Apply commits a distinct draft graph and trial assignment. The applied exact diagram uses the solver's canonical minimum, while the applied trial diagram shows chosen colors and any dashed conflict edge. Conflict means the two endpoints of that edge have equal trial colors; the exact coloring never has conflicts. Undo restores the prior applied graph and trial state, Reset restores the five-cycle and its conflicting trial. Presets remain drafts until Apply.

| Specimen | Edges | Exact chromatic number |
|---|---:|---:|
| Five-cycle | 5 | 3 |
| Complete graph | 10 | 5 |
| Edgeless graph | 0 | 1 |
| Path | 4 | 2 |

The initial five-cycle uses edges A–B,A–E,B–C,C–D,D–E. Its canonical minimum colors are 1,2,1,2,3. The trial colors 1,2,1,2,1 create conflict A–E. Removing that edge turns the cycle into a path whose exact and trial colors are 1,2,1,2,1. The graph's line intersections are not additional vertices; only the five labeled circles are vertices. The fixed positions are illustrative, not a physical network.

## Exact solver
The ten edges correspond to bits0–9 of a bounded integer mask, so exactly1024 simple graphs exist on five labeled vertices. For k=1 through5, the solver assigns colors in vertex order A–E, trying values1 through k in ascending order. At each step reject any candidate that equals an already-colored adjacent vertex. The first complete proper assignment is the lexicographically first coloring using the smallest possible palette. A proper five-color assignment always exists. Exactness is established by search over all smaller palettes, not by a greedy estimate. The independent oracle enumerates every assignment in base-k arithmetic without the production pruning, checks all edges and compares exact canonical results over all1024 graphs.

```mermaid
flowchart TD
 A[Draft edges and trial colors] --> B[Build exact edge mask]
 B --> C[Try palettes 1 through 5]
 C --> D[Lexicographic proper assignment]
 D --> E[Draft exact count and diagram]
 B --> F[Compare trial endpoint colors]
 F --> G[Trial conflict receipt]
 E --> H[Apply distinct snapshot]
 G --> H
 H --> I[Applied graph, trial and table]
 I --> J[Undo or reset]
```

## Run and verify
Serve static site directory over HTTP; runtime has no dependencies. Node24 npm test checks all1024 masks, exact minimum/lexicographic assignment against independent assignment enumeration, edge decoding, trial conflicts, geometry, invalid bounds and snapshot isolation. Hosted browser gates verify actual graph edges and coordinates, exact color labels, conflict line, native keyboard/touch checkboxes/selects, Apply/Undo/Reset, complete and edgeless cases and strict responsive layout. These are intended gates until hosted verification is recorded.

## Sources and limits
MIT combinatorial analysis [Chromatic Numbers and Polynomials](https://math.mit.edu/~fgotti/docs/Courses/C.%20Combinatorial%20Analysis/31.%20Chromatic%20Numbers%20and%20Polynomials/Chromatic%20Numbers%20and%20Polynomials.pdf) provides general graph-coloring definitions. No copied graph figures, lecture text, problems or source. The fictional graph and original visual plate are independent. NASA Space Apps Create Your Own Challenge is broad educational inspiration only, not a contest entry or affiliation. No real nodes, schedule, infrastructure, routing, network security, data storage, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.
