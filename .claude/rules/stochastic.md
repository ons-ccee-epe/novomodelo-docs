---
paths:
  - "src/content/docs/**/math/scenario-generation.mdx"
  - "src/content/docs/**/math/par-inflow-model.mdx"
  - "src/content/docs/**/math/multi-resolution-studies.md"
  - "src/content/docs/**/math/_impl/_scenario.*"
  - "src/content/docs/**/math/_impl/_par.*"
  - "src/content/docs/**/running/configuration.mdx"
  - "src/content/docs/**/reference/python-api.mdx"
  - "src/content/docs/**/reference/case-format/scenarios.mdx"
  - "src/content/docs/**/reference/output/stochastic.mdx"
  - "src/content/docs/**/entities/inflows/*"
  - "src/content/docs/**/entities/time-structure.mdx"
---

# Spec Patterns — Stochastic Sampling, Correlation & Opening Trees

Code facts to verify against `novomodelo` before editing these pages (code > spec).

When **updating stochastic sampling** (`scenario-generation.mdx` §2.5 and §3.2,
`par-inflow-model.mdx`, `_impl/_scenario.configure.mdx`,
`_impl/_scenario.notes.mdx`):

→ For the forward `historical` scheme, window discovery
(`discover_historical_windows`, `crates/novomodelo-stochastic/src/sampling/window.rs`)
builds the window pool and refuses an empty one (`no valid historical windows
found`), which pre-empts every later check; `check_historical_structure`,
`standardize_historical_windows` and `validate_historical_library`
(`crates/novomodelo-stochastic/src/sampling/historical.rs`) then run in that order:
`check_historical_structure` runs V2.1 and V2.9 (errors) and returns the
`HistoricalStructureProof` that standardization requires, standardization
(`standardize_historical_windows`, which returns `Result`) refuses, in release
builds and before writing any η, a window that reads an observation
`inflow_history` lacks, checked for every hydro over every observation the
windows read (`build_observation_sequence`), and a history with no row in a
study season (`StochasticError::InsufficientData`; every pool discovery builds
passes both, so no case reaches them), then standardizes each window, and the
library check runs V2.3 (an error) and V2.6
(a warning); its V2.5 is unreachable behind the empty-pool refusal. V2.2, V2.4 and V2.7
are construction invariants with no release-build check (only V2.7 is
re-asserted, by a `debug_assert!`). Lag seasons come from the calendar walk in
`crates/novomodelo-stochastic/src/season_cast/mod.rs` (`season_period_window`,
`previous_occurrence`, `nth_previous_occurrence`,
`StageCalendar::season_occurrences`) over the per-level cycles of `SeasonCycles`
(`crates/novomodelo-core/src/model/temporal.rs`; an `overlapping_pair` is refused in
`crates/novomodelo-io/src/stages.rs`), never from arithmetic on declared season ids.
Pre-study lag seasons for precompute and fitting come from `StitchedSeasonMap`
(`season_cast/stitched.rs`), history keys from `observation_occurrence_year`,
and fitting and correlation relabel to calendar positions on single-level maps
only (`par/fitting/cycle_positions.rs`). The `historical_residuals` noise method
(`crates/novomodelo-io/src/stages.rs`) builds the opening tree from the same library
(`build_opening_tree_library` in
`crates/novomodelo-sddp/src/setup/stochastic_pipeline.rs`); each stage draws its windows
without replacement, from one Fisher-Yates permutation of the pool seeded by
`derive_window_permutation_seed(tree_seed, stage_id)` (`noise/seed.rs`, tag `0x03`;
`tree/generate.rs`). `novomodelo validate` builds the
opening-tree library and constructs `StudySetup` for every deck (`validate_study`,
`crates/novomodelo-sddp/src/validate_phases.rs`), so it also builds the forward
scheme's library and reports the refusals `run` reports for it.

When **updating the simulation selection** (`running/configuration.mdx`
`simulation.selection`, `scenario-generation.mdx` §4.6, `_impl/_scenario.notes.mdx`,
the `StudySetupError` section of `reference/error-codes.mdx`):

→ `{"method":"replay"}` (`SimulationSelection::Replay {}`, braced so a stray
`num_scenarios` is a parse error; `crates/novomodelo-io/src/config/simulation.rs`)
resolves at study setup, and only with `simulation.enabled`, to the size of the
libraries the simulation reads (`ScenarioLibraries::simulation_view`,
`setup/scenario_library_set.rs`: the simulation's own library, else the
training one when the class's simulation scheme is the library's scheme).
`resolve_replay_simulation_count` (`crates/novomodelo-sddp/src/setup/mod.rs`)
refuses no library, libraries of different sizes and a count above `u32`
(`SddpError::Validation`, `StudySetupError`, label `config.json`, exit 1).
Scenario `s` reads window or external scenario `s % n`
(`LibraryDraw::ScenarioIndex`, `crates/novomodelo-stochastic/src/sampling/class_sampler.rs`);
training and the other methods keep `LibraryDraw::Hashed`, a node's pinned
external scenario still wins, and in-sample and out-of-sample classes draw as
under `sampled`. The window pool is in ascending year order
(`discover_historical_windows`) and external member `s` is `scenario_id` `s`.

When **updating spatial correlation estimation or opening-tree moment matching**
(`par-inflow-model.mdx` §6.1, `scenario-generation.mdx` §2.3,
`multi-resolution-studies.md` §4, `_impl/_par.configure.mdx`,
`_impl/_scenario.*`, `running/configuration.mdx`):

→ `compute_correlation_series`
(`crates/novomodelo-stochastic/src/par/fitting/correlation.rs`) correlates the
standardized inflow `(a − μ_m)/s_m` (population statistics, 0 when `s_m = 0`)
through pairwise-complete Pearson estimates: a pooled `default` profile and a
per-season `season_XX` profile where every pair has ≥ 30 periods
(`MIN_CORRELATION_PAIRS`). Estimation runs only on `full_estimation`,
`partial_estimation` and `user_ar_history_stats` without `correlation.json`;
`correlation_source` is `user_file` whenever the file is present.
→ `match_stage_moments` (`crates/novomodelo-stochastic/src/tree/moment_matching.rs`)
runs on every generated tree after the correlation, per stage, on inflow
coordinates only: population mean 0 and variance `Σ_j D_cj²` (`implied_class_variances`, `correlation/resolve.rs`;
1 unless an eigenvalue was clipped). It skips `historical_residuals` stages,
`file` trees, one-opening stages and constant coordinates; load and NCS noise and
out-of-sample draws are never matched; the exported tree is the matched one.
→ A group that resolves only part of its entities is factorised on the principal
submatrix over its resolved members, in group order (`restrict_to_resolved_members`,
`correlation/resolve.rs`), after the whole matrix is decomposed so every entry is
validated; `warn_partially_resolved_groups` logs one `tracing::warn!` naming each
such group (the Python module installs no subscriber, so it reaches the CLI only).
→ **Noise groups** are adjacent study stages sharing `(season_id, start year)`.
`reject_group_stage_larger_than_first` (`tree/generate.rs`) refuses a later stage
with more openings, counted after the historical-window and external clamps,
than the group's first stage (`StochasticError::InsufficientData`, exit 1;
`validate` labels it `scenarios/inflow_history.parquet`); one with fewer copies
the first openings, with a warning.
→ **MPI**: `novomodelo run` compares eight setup digests as min/max across ranks
in one allreduce (`RANK_CHECKED_ARTIFACTS`, `rank_checked_fingerprints` and
`refuse_rank_disagreement`, `crates/novomodelo-cli/src/commands/run/setup.rs`;
`min_max_across_ranks`, `novomodelo-comm`): the opening tree and PAR model
(FNV-1a), the hydro model set, the load and NCS models, the training and
simulation historical libraries (0 when absent) and the stage LP template
digest; it exits 4 naming the first that differs; non-root ranks drop every log event below ERROR
(`keeps_event`, `crates/novomodelo-cli/src/main.rs`).
