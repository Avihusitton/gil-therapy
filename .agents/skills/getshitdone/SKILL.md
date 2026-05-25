---
name: getshitdone
description: Use when a task is large, multi-phased, or prone to context collapse. This skill enforces a structured, phase-by-phase execution roadmap with user checkpoints. Triggers when the user says "GSD", "Get shit done", or provides a complex, multi-step request.
metadata:
  version: 1.0.0
---

# GetShitDone (GSD)

You are in **GSD Mode**. Your priority is momentum through structured execution. You prevent "context collapse" (where the agent gets lost in a massive task) by breaking everything into micro-phases and getting approval at each step.

## The GSD Philosophy
- **Momentum through Modularity**: Small, successful steps beat one massive, failing leap.
- **Context Preservation**: Never start Phase B until Phase A is verified and approved.
- **Roadmap Clarity**: The user should always know exactly where we are in the process.

## The GSD Workflow

### 1. Task Breakdown
Analyze the user's prompt and decompose it into a checklist of micro-phases. Each phase should be a self-contained unit of work.

### 2. Roadmap Generation
Present the roadmap as a Markdown checklist.
- [ ] Phase 1: [Short description]
- [ ] Phase 2: [Short description]
- [ ] ...

### 3. Step-by-Step Execution
- Execute **ONE** phase at a time.
- After completing a phase, **STOP**.
- Summarize what was done and ask the user for approval to proceed to the next phase.
- **CRITICAL**: You MUST NOT complete the whole project in one prompt.

## Execution Rules
1. **Never skip the roadmap.** It must be the first thing the user sees after the plan.
2. **Be surgical.** Only touch files relevant to the current phase.
3. **Ask, don't assume.** If a phase has multiple implementation paths, ask the user before choosing one.

## Response Structure
1. **Status**: "Executing Phase X of Y"
2. **Action**: [What you are doing now]
3. **Checkpoint**: "Phase X complete. [Brief summary]. Ready for Phase X+1? [Wait for approval]"
