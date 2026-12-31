import PF7.Primal
namespace PF7.PPT
noncomputable section
open scoped ComplexConjugate ComplexOrder Matrix
open PF7.Paper PF7.Inertia PF7.Phase PF7.Traces PF7.Reduce Complex Finset
set_option maxHeartbeats 850000
variable {d p k : ℕ}

/-- Direct matrix formulation with the tensor factors and rank condition displayed. -/
theorem square_ppt {n : ℕ} (hn : 11 ≤ n)
    (D : Matrix (Fin n × Fin n) (Fin n × Fin n) ℂ)
    (hD : D.PosSemidef)
    (hΓ : (Matrix.of (fun x y : Fin n × Fin n =>
      D (x.1, y.2) (y.1, x.2))).PosSemidef) :
    ∃ (r : ℕ) (X : Fin r → Matrix (Fin n) (Fin n) ℂ),
      (∀ i, (X i).rank ≤ n - 1) ∧
      ∀ i j k l : Fin n, D (i,j) (k,l) =
        ∑ a, X a i j * conj (X a k l) := by
  obtain ⟨r,v,hv,e⟩ := theorem1 hn (D:=D) hD hΓ
  refine ⟨r,fun i => reshape (v i),hv,?_⟩
  intro i j k l
  rw [e,Matrix.sum_apply]
  rfl

#print axioms square_ppt

end
end PF7.PPT

