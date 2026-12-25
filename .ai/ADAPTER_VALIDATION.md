<!-- BEGIN MANAGED: AGENT-GOVERNANCE PHASE-2B-C GIL -->
# Adapter validation — gil

- `validated_at_utc`: `2026-08-04T09:50:10Z`
- `workspace`: `C:\Avihusitton`
- `target_project`: `C:\Avihusitton\gil`
- `writing_host`: Codex desktop, central session; sole writer.
- `planner_reviewer`: `gpt-5.6-sol`, reasoning `xhigh`, based on active-session evidence previously supplied by the owner.
- `mechanical_validators`: read-only Codex subagents explicitly dispatched as `gpt-5.6-terra`, reasoning `medium`; the dispatch packet is the model/effort evidence and the validator reported that it could not independently inspect host runtime metadata.
- `write_lease`: Sol was the sole writer; Terra validators received no write lease.
- `validated_targets`: `AGENTS.override.md`; `GEMINI.md`; `.agents\rules\00-shared-governance.md`; `.ai\PROJECT_PROFILE.md`; `.ai\HANDOFF.md`; `.ai\ADAPTER_VALIDATION.md`.
- `structure`: passed — all six targets exist; each has exactly one managed block and the Rule has exact `trigger: always_on` frontmatter.
- `required_sources`: passed — referenced sources exist and the declared local-policy hash matches.
- `safety`: passed — no obvious secret patterns, no unauthorized target, and no application/live-system execution.
- `git_and_state`: passed — branch `main`, HEAD `f82075c453fc10a24d68613d318c2a0d780c1152`, seven pre-existing dirty entries and two commits ahead were preserved; historical deletions remain deleted.
- `cross_project_boundaries`: passed — no automatic dependency from `gil-branding` or `gil-marketing` and no cross-write authority.
- `codex_independent_validation`: **PASSED**.
- `phase_2b_b_file_acceptance`: **PASSED — 6/6**.
- `codex_fresh_project_automatic_loading`: **PENDING / NOT PROVEN**.
- `antigravity_2_0_validation`: **PENDING**.
- `two_host_acceptance`: **PENDING**.
- `persistent_cross_model_router`: **IMPLEMENTED AND STATICALLY VALIDATED** in the managed blocks of `C:\Avihusitton\.agent-governance\MODEL_ROUTING.md` and `C:\Avihusitton\AGENTS.md`; fresh-session automatic loading remains pending.
- `application_runtime`: not executed or contacted.

This validation grants no application, Git, dependency, configuration, credential, service, deployment, external-system, or cross-project mutation.
<!-- END MANAGED: AGENT-GOVERNANCE PHASE-2B-C GIL -->
