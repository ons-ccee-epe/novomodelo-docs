---
paths:
  - "src/content/docs/**/math/hydro-production-models.mdx"
  - "src/content/docs/**/math/system-elements.mdx"
  - "src/content/docs/**/math/state-augmentation.md"
  - "src/content/docs/**/math/_impl/_hydro*"
  - "src/content/docs/**/math/inflow-nonnegativity.md"
  - "src/content/docs/**/math/lp-formulation.md"
  - "src/content/docs/**/math/penalty-system.mdx"
  - "src/content/docs/**/math/cut-management.mdx"
  - "src/content/docs/**/math/stopping-rules.mdx"
  - "src/content/docs/**/math/scenario-generation.mdx"
  - "src/content/docs/**/math/_impl/_penalties.*"
  - "src/content/docs/**/running/configuration.mdx"
  - "src/content/docs/**/reference/generic-constraints.mdx"
  - "src/content/docs/**/reference/output/simulation.mdx"
  - "src/content/docs/**/reference/output/hydro-models.mdx"
  - "src/content/docs/**/reference/case-format/hydros.mdx"
  - "src/content/docs/**/reference/case-format/production-models.mdx"
  - "src/content/docs/**/entities/generation/hydro-plants.mdx"
  - "src/content/docs/**/entities/inflows/inflows.mdx"
  - "src/content/docs/**/entities/generic-constraints.mdx"
  - "src/content/docs/**/entities/penalties.mdx"
---

# Spec Patterns — Hydro Production, Cascade & Inflow

Code facts to verify against `novomodelo` before editing these pages (code > spec).

When **updating hydro production / FPHA** (`hydro-production-models.mdx`):

→ Computed-FPHA fit is a **3-D convex hull** of the `(volume, turbined)` cloud at
zero lateral flow (`q_lat = 0`) over `[0, turbined_fit_max_m3s]` (default `max_turbined_m3s`; flow
axis starts at 0; **no** lateral-flow axis; **no** synthetic closing point — the q=0
column anchors), capped at installed capacity, with a least-squares **`α`
correction**. Each plane's `γ_S` is the mean, over the zero-lateral-flow grid points
where that plane binds (within `1e-8` MW of the planes' minimum), of a
zero-anchored least-squares slope of generation against the lateral flow
`q_lat` over 101 samples of `[0, S_max]`, sampled through
`φ(v, q, q_lat)` with the tailrace at `h_tail(f·q + q_lat)`, `f` being the
plant's `own_outflow_factor` (default 1.0) and `q_lat` its `tailrace_flow`
lateral flow (own spill times `f`, plus the declared outflow and
incremental-inflow influences; the own spill alone when nothing is declared).
The plane extrapolates linearly above `S_max` and is not an outer bound of
`φ` in `q_lat`; `S_max` is
`spillage_fit_max_m3s`, else 2 × the mean inflow history when above 0, else
2 × `max_turbined_m3s` (`FphaColumnLayout::resolve_spillage_fit_max_m3s`, novomodelo-io `extensions/production_models.rs`). Both fit maxima are optional and must be
finite and `> 0` (`validate_fit_maxima`, SchemaError). Planes are fit only on
the stages that select `fpha` (`fit_computed_planes_per_stage`), so a plant may
mix FPHA and other models across stages; on a computed plant every `fpha` entry
is fit from geometry (`determine_source`). Run-of-river supported (`γ_V`
snapped to 0). **`reference_volume`**
(`volume_hm3` XOR `percentile`) is the single source of truth. A plant without
turbine capacity (`max_turbined_m3s` or `max_generation_mw` ≤ `1e-9`, `Hydro::has_turbine_capacity`)
whose FPHA source is computed, or precomputed with no hyperplane rows, resolves
to constant productivity `0.0` with provenance
`ProductionModelSource::NoTurbineCapacity`, no export rows, and a
`no_turbine_capacity` entry in `training/hydro_models.json`. `fit_gamma_s_for_planes`
keeps each plane's mean `γ_S`, with no bound from the fitting window (snapped
to +0.0 above `−1e-10`; `S_max ≤ 0` leaves it at 0), so a plane can fall below
0 at zero turbining under lateral flow, where the LP turbines water at 0 MW or
pays plane slack; `semantic.5b.55` warns only on a precomputed plane below 0
at `(v_min, 0, 0)` of the fitting window. In the LP, a term
without capacity folds to 0 in the turbined and generation caps; an FPHA plant
without capacity at every block of a stage is Dormant (no generation column,
plane rows or slack; it spills); a (cell, block) without capacity in a live
plant has free plane rows and slack fixed at 0, with λ unchanged; turbined and
generation minima are dropped where the plant cannot produce (the minimum
outflow is not, except at a PreFilling stage, where both outflow rows are free
and both outflow slacks pinned `[0, 0]`: `outflow_bounds_apply`,
`lp/builder/hydro_state.rs`; `semantic.5a.73` warns on a positive
`hydro_bounds` `min_outflow_m3s` there); affected hydros are listed under `frozen_turbining` in
`training/hydro_models.json`. `ForebayTable::new` (`fpha_fitting/geometry.rs`)
refuses a height fall larger than `envelope_tolerance` (novomodelo-io, the
function `semantic.5a.9` uses) and holds the running maximum across a smaller
dip; `resolve_downstream_level` refuses a downstream table that fails to build,
naming both plants, which the load checks pre-empt. Verify against
`crates/novomodelo-sddp/src/production/fpha_fitting/` and
`crates/novomodelo-sddp/src/production/hydro_models/production.rs`.

When **updating water travel time / cascade** (`state-augmentation.md §6`,
`system-elements.mdx`, `_impl/_hydro.*`):

→ A hydro's `travel_time_hours` on its **main cascade arc** delays release as
**augmented Benders state** — in-transit buckets, one slot per downstream plant
per maturity lag, pinned by column bounds like all state (`state_space.rs`,
shared `delivery_ring.rs`; declared arcs in
`crates/novomodelo-sddp/src/bucket_topology.rs`, `TransitBucketTopology::arcs`).
`InitialConditions.past_defluences` seeds stage-0 buckets; validation requires
history ≥ the arc travel time. Output: `simulation/in_transit/`. A release
maturing into a plant that is PreFilling at maturity lands on the water-balance
row(s) of that plant's short-circuit target (`−1` on a parallel stage,
`−arrival_density[k]` per block on a chronological one;
`push_maturing_bucket_coupling`, `fill_prefilling_shortcircuit` in
`lp/builder/entries.rs`), and leaves at the system outlet when no downstream
plant is non-PreFilling. Without a
`policy.boundary`, volume maturing **past the last stage is dropped**
(documented limitation): `build_transit_bucket_topology` caps the terminal
deep-lag slots only then, and with a boundary they stay live and reach the
boundary-priced projection.

When **updating inflow non-negativity** (`inflow-nonnegativity.md`,
`lp-formulation.md` §4/§10, `penalty-system.mdx`, the Tier 1 convexity bullet of
`cut-management.mdx`, `stopping-rules.mdx` §5, `scenario-generation.mdx` §3,
`running/configuration.mdx`, `reference/output/simulation.mdx`):

→ The methods are the strategies of Larroyd et al. (2022): the raw PAR
realization `a_h` is the realized inflow ẑ the rows read as a right-hand-side
constant and stays in the inflow lags under every method, never clamped
(`realize_inflow`, `crates/novomodelo-sddp/src/stochastic/noise.rs`), and the correction is the
inflow-slack column `σ^inf`, present when `has_slack_columns`
(`truncates() || slack_is_priced()`, `stochastic/inflow_method.rs`). With the
truncation amount `a^-_h = max(0, −a_h)`: `none` has no column; `penalty` is
`[0, ∞)`, priced; `truncation` is fixed at `[a^-, a^-]` at cost 0;
`truncation_with_penalty`, the default (`novomodelo-io/src/config/modeling.rs`),
is `[0, a^-]`, priced at `inflow_nonnegativity_cost` × stage hours. Template bounds
are `[0, 0]` (`fill_inflow_slack_columns`, `lp/builder/columns.rs`) and every
solve patches them from its own realization, divided by `col_scale`
(`apply_inflow_slack_col_bounds`, `noise.rs`). The slack carries exactly the realized
inflow's water-row coefficients, on a PreFilling plant's short-circuit target too
(`push_local_inflow_coupling`, `lp/builder/entries.rs`). Limitation (Larroyd
§2.5): under a PAR model with lag terms (an AR order above zero or an annual
component) `a^-` is piecewise-linear in the lags, so the cost-to-go need not be
convex in them and the lower bound can exceed the upper bound; the gap rule
triggers neither arm on a crossing `LB − UB` above `gap_crossing_allowance`
(`1e-7 · max(1, |LB|)`, `convergence/stopping_rule.rs`) and the monitor warns once
(`convergence/convergence.rs`), but a gap that closes over an LB above the optimum
certifies nothing. The paper has no noise-adjustment variable;
`inflow-nonnegativity.md` §6.2 maps each method to its strategy.

When **updating the generic-constraint `hydro_inflow` term**
(`reference/generic-constraints.mdx`, section `hydro_inflow`; `lp-formulation.md`
§10, Hydro Inflow):

→ `hydro_inflow` parses as a block-capable variable
(`crates/novomodelo-io/src/constraints/generic.rs`) and `resolve_hydro_inflow`
(`crates/novomodelo-sddp/src/lp/builder/generic_constraints.rs`) resolves it to a
**rate** identity (m³/s), not the `−τ`-weighted storage-balance row: the plant's
local realized inflow (a constant that shifts the row's bounds through
`inflow_out`), its inflow slack under the truncation methods only
(`push_local_inflow_rate`), inflow diverted into the plant, upstream releases
weighted by the share the downstream balance row credits to the block, and
maturing transit water. Each upstream PreFilling plant whose short-circuit
targets this plant adds its local inflow (with its slack under the truncation
methods), diverted inflow and upstream releases
at `1.0`, and its maturing bucket at the rate `arrival_density[blk]/τ(blk)`
(`push_maturing_bucket_rate`). The plant's own outflows,
evaporation, withdrawal slacks, the `penalty` inflow slack, AR-lag `ψ` and
pumping are excluded.
