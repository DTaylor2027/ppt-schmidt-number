# PF7 · Lean verification of the PPT Schmidt-number theorem

31 December 2026 · Lean 4.37.1 · mathlib v4.37.1

## What Lean checked

For every natural number \(d\ge 11\), let \(D\) be a complex matrix indexed by pairs in \(\{1,\ldots,d\}^2\). Suppose that \(D\) and the matrix with entries \(D_{(i,l),(k,j)}\) at position \(((i,j),(k,l))\) are positive semidefinite. Then there are finitely many \(d\times d\) complex matrices \(X_a\) with rank at most \(d-1\) such that

\[
D_{(i,j),(k,l)} = \sum_a (X_a)_{ij}\overline{(X_a)_{kl}} .
\]

This is the Schmidt-number conclusion of Theorem 1 in the accompanying manuscript. Normalization of the trace is unnecessary. Zero is allowed. The theorem is existential and does not supply an algorithm for producing the decomposition.

The direct statement in `PF7/Explicit.lean` is named `PF7.PPT.square_ppt`. It spells out both the partial transpose and the entries of the decomposition. It follows from `PF7.PPT.theorem1` in `PF7/Primal.lean`. The only inputs to the direct statement are the dimension, the matrix and the three displayed conditions. In particular, no spectral-budget, eigenbasis, regularity, or analytic-bound hypothesis is left to be supplied by the caller.

## Proof map

| Step | Sources under PF7/ | Result |
|---|---|---|
| Lemmas 3 and 4 | Columns, Bridge, Lemma4, Uniform, Frame, Index | The cost constraints and the averaged swap estimate follow from the normalized data. |
| Lemma 5 | Envelope, MeanSquare, WeightedG, Lemma5 | The sum of individual errors, the signed identity and all three branches for the bound on \(G\) hold. |
| Lemma 6 | Harmonics, Projection, PowerTail, CoeffBounds, ResidualNorm, Lemma6 | Both residual mean-square estimates hold under the chosen phase. |
| Lemma 7 | Denominator, AngleAverage, Bessel, TaylorDet, CircleBound, Joint, WeightedDet, Rotation, SpectralDet, CapMatrix, Cap, AvCap, Lemma7, TailColumns | The mixed and pure tail trace inequalities hold for every admissible tail vector. |
| Proposition 8 | PolarTail, Averages, Center, LowerT, RotTrace, FirstBound, Blocks, UpperPoint, UpperMean, Proposition8 | Both sides of the scalar estimate follow. The estimate hypothesis of the earlier pencil theorem is discharged. |
| Scalar exclusion | Paper, Reduction, Finite, Large, Scalar, Certificates | The interval certificates handle 11 through 63 and the analytic proof handles every dimension at least 64. |
| Lemma 2 | Untwist, Filtering, EquationOne, Separation, SingularForm, SimpleSpectrum, Perturb, OpenPPT, OpenTest, StrictPPT | The phase, change of basis, strict margin and perturbation steps exclude a separating form at strictly positive partial transpose. |
| Operator statement | Operator, WitnessFrame, Dual | The square-root factorization and diagonalization produce the column form. Adding a positive multiple of the identity and then removing it proves the dual inequality for arbitrary PPT operators. |
| Finite decomposition | CompactHull, TraceDual, Atoms, Primal, Explicit | Compact convex separation gives a finite sum of rank-deficient pure terms. Each term is checked using the rank of its reshaped matrix. |

## Details for a referee

The formal argument sometimes uses a different route to the same inequality. The determinant estimate multiplies an exponential bound over the eigenvalue multiset. The second-order coefficient is isolated using the product at opposite points of a circle. The angular average uses cancellation of Fourier modes. The perturbation uses a polynomial resultant and open conditions on compact spheres. This avoids a separate theorem on continuity of the spectral radius.

The dual proof uses the second-factor partial transpose. The trace pairing is the real part of the trace of a matrix product. The proof converts a continuous separating functional into a Hermitian matrix, then applies the dual result to exclude a separator of the compact convex hull of the trace-bounded singular terms.

## Verification record

An isolated replay compiled 92 supporting modules and the root module from source under Lean 4.37.1 on arm64 macOS. The replay completed with no warnings or errors. The source audit found no proof placeholders, added axioms or native decision shortcuts. The proof of the finite exclusion checks the supplied rational witnesses by kernel reduction.

The axiom report for the direct theorem lists only `propext`, `Classical.choice` and `Quot.sound`. These are standard Lean foundations. The source archive contains the full replay log, source files, pinned dependency settings, a checksum manifest and optional certificate regeneration tools. See README.md for replay instructions.

## Scope

The proof covers the PPT Schmidt-number statement for d ≥ 11. The unrestricted conjecture in dimensions 6 through 10 is outside this result. The equivalent positive-map formulation has not been formalized separately in this checkpoint. The Lean verification does not adjudicate novelty, bibliographic priority, AIRR.science acceptance, or a review score.
