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
Serve static site directory over HTTP; runtime has no dependencies. Node24 npm test checks all1024 masks, exact minimum/lexicographic assignment against independent assignment enumeration, edge decoding, trial conflicts, geometry, invalid bounds and snapshot isolation. Hosted browser gates verify actual graph edges and coordinates, exact color labels, conflict line, native keyboard/touch checkboxes/selects, Apply/Undo/Reset, complete and edgeless cases and strict responsive layout. The corrected source passed these gates; see the verified evidence below.

## Verified deployment (2026-12-29)

The original 26-file source passed initial Pages [52516031905](https://github.com/brajesh31-dev/graph-colour-register/actions/runs/52516031905) and CodeQL [52516031912](https://github.com/brajesh31-dev/graph-colour-register/actions/runs/52516031912). Independent inspection found that JavaScript's array iteration skipped holes in the exported trial-color validator and null could throw a TypeError. Although native selectors produce dense arrays, validation now explicitly requires all five own indexed integer values and a non-null object. An invalid state is rejected by the validator and inspect raises RangeError. Only the model validation and model test changed; all 18 original assertion lines and the browser fixture are unchanged. Eight strict regression checks were added for null, undefined and missing trial indices.

The corrected exact source commit [d684022](https://github.com/brajesh31-dev/graph-colour-register/commit/d6840222f6ffa59365dfcc6188d12071bdd9f24b) passed [Pages 52516447932](https://github.com/brajesh31-dev/graph-colour-register/actions/runs/52516447932): all three Node suites, Chromium fixture in eight viewport/motion combinations, artifact and deployment. [CodeQL 52516447917](https://github.com/brajesh31-dev/graph-colour-register/actions/runs/52516447917) passed both analyses with 4/4 JavaScript, 2/2 Actions and 1/1 HTML files extracted and results uploaded. The corrected candidate passed 3,100 strict model assertions; a separate set-partition oracle verified all 1,024 graphs and 53,248 trial-color partitions, plus six invalid states, for 56,332 independent comparisons. The exact chromatic-number distribution for 1–5 colors is 1, 375, 582, 65, 1.

Independent live replay verified the initial five-cycle's canonical colors 1,2,1,2,3, five actual edges and A–E trial conflict, with actual A–B line SVG endpoints (120,28) and (207,92). Keyboard Space on A–E removed the edge only in the draft; Apply gave a four-edge path, canonical colors 1,2,1,2,1 and no trial conflicts. Undo restored the cycle, and choosing E=3 and applying resolved the trial conflict without changing the exact five-cycle. Complete showed ten edges, five distinct colors and no conflicts; Edgeless showed zero edges and one color for all five vertices. Reset restored the initial cycle, conflict and history zero. No desktop document overflow or app-origin error was observed.

At that checkpoint GitHub listed zero open code scanning, dependency vulnerability, malware and secret scanning alerts, main only, and no open issues or PRs. This is point-in-time evidence for the toy graph workbench, not a general network security or accessibility claim.

## Sources and limits
MIT combinatorial analysis [Chromatic Numbers and Polynomials](https://math.mit.edu/~fgotti/docs/Courses/C.%20Combinatorial%20Analysis/31.%20Chromatic%20Numbers%20and%20Polynomials/Chromatic%20Numbers%20and%20Polynomials.pdf) provides general graph-coloring definitions. No copied graph figures, lecture text, problems or source. The fictional graph and original visual plate are independent. NASA Space Apps Create Your Own Challenge is broad educational inspiration only, not a contest entry or affiliation. No real nodes, schedule, infrastructure, routing, network security, data storage, external runtime or audio.

See [security](SECURITY.md), [contributing](CONTRIBUTING.md), [support](SUPPORT.md) and [notice](NOTICE.md). Public source availability does not grant a distribution license.
