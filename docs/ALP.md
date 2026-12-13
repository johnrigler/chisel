# ALP: the ghost in the machine

Chisel excavates. ALP stitches. Her hems are uneven.

ALP is the literary name for the continuity between independently discovered records, across chains, archives and transport mechanisms. It refers to Anna Livia Plurabelle in James Joyce's *Finnegans Wake*. This is separate from eCash's token protocol also called ALP.

## Foundational inscription: FW 104.01–03

Source: *Finnegans Wake*, Book I, chapter 5, p. 104, lines 1–3.
- https://finwake.com/1024chapter5/fw05.htm
- https://research.st-andrews.ac.uk/elucidationofcomplications/artFS1965.html

The first inscription is a proposed eight-fragment sequence, preserving the spelling, punctuation and ordering of the source. The spaces between fragments reconstruct the paragraph.

| Fragment ID | Exact text |
| --- | --- |
| FW104.01-03/01 | In the name of |
| FW104.01-03/02 | Annah the Allmaziful, |
| FW104.01-03/03 | the Everliving, |
| FW104.01-03/04 | the Bringer of Plurabilities, |
| FW104.01-03/05 | haloed be her eve, |
| FW104.01-03/06 | her singtime sung, |
| FW104.01-03/07 | her rill be run, |
| FW104.01-03/08 | unhemmed as it is uneven! |

## Proposed wire convention

- Each fragment can be inscribed in an independent transaction as literal UTF-8 in OP_RETURN; no normalization of the source text.
- A separate protocol marker or metadata record identifies the work, passage, fragment number and total count. The text itself remains readable without Chisel.
- A linguistic Thunderword may provide an additional discovery key; its constrained alphabet is not the canonical text. Split long labels or use a shorter marker rather than truncating the original.
- A manifest can reference confirmed chain-qualified transaction IDs, output indices and payload hashes. Repeated publication on different chains is redundancy, not a new fragment.
- Chisel may reconstruct the prayer from any verified combination of copies. Missing fragments remain visibly missing. No required indexer, server, chain, token or fixed chain allocation.
- The final clause is the architectural motto. "Her hems are uneven" is our interpretive shorthand, not Joyce's exact wording.

## Status

Design and inscription plan only. No funds spent, no transactions signed or broadcast, and no on-chain anchors claimed. Start with reviewed, low-cost test inscriptions after the address generator and transaction regression floor have been verified.
