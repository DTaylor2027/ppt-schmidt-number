# Nonmaximal Schmidt number of PPT states in square dimensions d ≥ 11

**Dylan Taylor** · Independent Researcher · [ORCID 0009-0002-2407-2482](https://orcid.org/0009-0002-2407-2482)  
Preprint v1.0.2 · 1 January 2027

[Read the paper](manuscript.pdf) · [LaTeX](manuscript.tex) · [Offline MathML edition](manuscript.html) · [Formal proof and reproduction package](ppt-schmidt-number.zip) · [Replication data](PPT-Replication-Data.zip)

## Result

Every positive semidefinite operator on a pair of complex d-dimensional spaces with positive partial transpose has a finite decomposition into pure operators whose vectors have Schmidt rank at most d − 1, for all d ≥ 11. A weighted swap average and a determinant estimate reduce the proof to two scalar tests. The argument is analytic for d ≥ 64 and uses a certified finite calculation for 11 ≤ d ≤ 63.

The paper also explains the equivalent positive-map statement. The relaxation admits strict feasible points in dimensions 6–10, so this approach leaves these cases unresolved.

## Formal proof

Read the [direct Lean theorem](Explicit.lean), [verification report](Verification.md) and [clean compilation log](verification.log). The theorem `PF7.PPT.square_ppt` establishes the matrix decomposition. Section 2 of the paper proves the equivalence with the positive-map formulation.

Download and extract [ppt-schmidt-number.zip](ppt-schmidt-number.zip) to obtain every source file, dependency pin, checksum manifest, and replay script, including the supporting modules for `Explicit.lean`. The complete instructions are in `PF7Lean/README.md` inside the archive. The replay used Lean and mathlib 4.37.1. It includes a kernel-checked certificate with 1,917 leaves.

## Changes in v1.0.2

Section 2 writes out the Choi quadratic form and specifies the entrywise conjugation of the input components. Lemma 5 distinguishes the centered trace from the signed sum used in Proposition 8 and explains why their mean squares agree. Lemma 7 identifies the conjugated factor in the squared remainder. The theorem, its Lean proof, the numerical checks and the data are unchanged.

The proof archive includes an optional `NotationChecks.lean` file. It checks the Choi quadratic form in coordinates, the centered trace identity and the exact square in Lemma 7. To run these checks after setting up the dependencies, enter the extracted archive's `PF7Lean` directory and run `lake env lean ../NotationChecks.lean`. The signed mean-square identity is `PF7.Phase.signed_G` in `PF7/Orthogonal.lean`. The full positive-map equivalence remains a paper proof.

## Reproducing Proposition 10

Appendix A pins the original [v1.0.0 archive](https://github.com/DTaylor2027/ppt-schmidt-number/releases/tag/v1.0.0) to [commit `4c410df07a865f8d54622bf7188b93bb5802bd59`](https://github.com/DTaylor2027/ppt-schmidt-number/tree/4c410df07a865f8d54622bf7188b93bb5802bd59). Its printed [hashes](https://github.com/DTaylor2027/ppt-schmidt-number/blob/4c410df07a865f8d54622bf7188b93bb5802bd59/SHA256SUMS) identify that release and the files it contains. The manuscript and the ZIP that includes it change with each revision. Use the [v1.0.1 manifest](https://github.com/DTaylor2027/ppt-schmidt-number/blob/3352027654dc9ee95b1dab2822b143f8560e8e17/SHA256SUMS) for the preceding revision and [SHA256SUMS](SHA256SUMS) in this directory for v1.0.2.

For the 53 dimensions from 11 through 63, the integer verifier generates 1,020 pairs and 1,751 terminal intervals. The cost test excludes 921, and inequality (7) excludes 830. The smallest certified lower bound is 0.001121954569 at d = 11 and m = 1. See line 100 of `data/intervals.csv`, counting the header. The separate Lean proof uses 1,917 leaves.

Run the following in a fresh working copy. Use Node.js with BigInt and Python 3.10 or newer with assertions enabled. On systems without shasum, substitute `sha256sum -c SHA256SUMS`.

```sh
shasum -a 256 -c SHA256SUMS
unzip -q ppt-schmidt-number.zip
cd ppt-schmidt-number
shasum -a 256 -c SHA256SUMS
for t in intervals dimensions controls; do
  node data/verify.mjs "$t" > "$t.new"
  cmp "$t.new" "data/$t.csv"
done
python3 -B checks/validate_archive.py
python3 -B checks/crosscheck.py
```

Expect silent comparisons, 1,020 complete covers and a final PASS from the trisection check. The rational validator reads all three CSV files. It recomputes the tangent and quadratic checks on the stored intervals. The trisection check constructs its own partition.

## Rights and disclosure

The paper is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The three data tables and data dictionary are dedicated under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). See [rights and reuse](LICENSE.md) for scope and software terms.

OpenAI Codex assisted with mathematical investigation, proof development, Lean formalization, computational verification and preparation of the manuscript.
