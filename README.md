# Nonmaximal Schmidt number of PPT states in square dimensions d ≥ 11

**Dylan Taylor** · Independent Researcher · [ORCID 0009-0002-2407-2482](https://orcid.org/0009-0002-2407-2482)  
Preprint v1.0.0 · 31 December 2026

[Read the paper](manuscript.pdf) · [LaTeX](manuscript.tex) · [Offline MathML edition](manuscript.html) · [Formal proof and reproduction package](ppt-schmidt-number.zip) · [Replication data](PPT-Replication-Data.zip)

## Result

Every positive semidefinite operator on a pair of complex d-dimensional spaces with positive partial transpose has a finite decomposition into pure operators whose vectors have Schmidt rank at most d − 1, for all d ≥ 11. A weighted swap average and a determinant estimate reduce the proof to two scalar tests. The argument is analytic for d ≥ 64 and uses a certified finite calculation for 11 ≤ d ≤ 63.

The paper also explains the equivalent positive-map statement. The relaxation admits strict feasible points in dimensions 6–10, so this approach leaves these cases unresolved.

## Formal proof

Read the [direct Lean theorem](Explicit.lean), [verification report](Verification.md) and [clean compilation log](verification.log). The theorem `PF7.PPT.square_ppt` establishes the matrix decomposition. Section 2 of the paper proves the equivalence with the positive-map formulation.

Download and extract [ppt-schmidt-number.zip](ppt-schmidt-number.zip) to obtain every source file, dependency pin, checksum manifest, and replay script, including the supporting modules for `Explicit.lean`. The complete instructions are in `PF7Lean/README.md` inside the archive. The replay used Lean and mathlib 4.37.1. It includes a kernel-checked certificate with 1,917 leaves.

## Reproducing the data

Extract [PPT-Replication-Data.zip](PPT-Replication-Data.zip) and place [verify.mjs](verify.mjs) in the same folder. Run the following with Node.js and compare the new tables with the three original CSVs.

```sh
node verify.mjs intervals > new-intervals.csv
node verify.mjs dimensions > new-dimensions.csv
node verify.mjs controls > new-controls.csv
cmp intervals.csv new-intervals.csv
cmp dimensions.csv new-dimensions.csv
cmp controls.csv new-controls.csv
```

This separate calculation checks 1,020 dimension and sign pairs and 1,751 terminal intervals, plus five small-dimension controls. The full proof package includes a [second validation](validation.txt) with rational arithmetic in `checks/validate_archive.py`. All three tables are documented in the dataset README. A Harvard Dataverse deposit is planned.

## Rights and disclosure

The paper is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The three data tables and data dictionary are dedicated under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). See [rights and reuse](LICENSE.md) for scope and software terms.

OpenAI Codex assisted with mathematical investigation, proof development, Lean formalization, computational verification and preparation of the manuscript.
