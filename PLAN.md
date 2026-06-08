# Clawvisor Clean-Room Implementation Plan

## Assigned Company

Clawvisor - authorization layer for AI agents.

Public reference: https://www.ycombinator.com/companies/clawvisor

Public repository: https://github.com/PalmerMichaels/clawvisor-public

## Clean-Room Scope

This project will implement a synthetic, public-demo TypeScript tool that shows how an authorization layer for AI agents could evaluate requests, apply least-privilege policies, require approvals for risky actions, and produce an audit trail.

The implementation will not copy proprietary source, private data, trademarks, logos, branding, marketing copy, visual design, or assets. It will use only high-level public product descriptions and synthetic data.

## Non-Regulated Boundaries

- No production integrations.
- No bypassing access controls.
- No real credentials, tokens, user data, or customer data.
- No legal, financial, clinical, brokerage, certification, or real-money behavior.
- No real authorization decisions for live systems.

## Milestones

1. Create a minimal TypeScript Node project with scripts for build, demo, validation, and tests.
2. Model synthetic agents, resources, permission policies, approvals, requests, and audit entries.
3. Implement an authorization engine that evaluates scopes, environment constraints, risk levels, and approval requirements.
4. Add a CLI demo that runs an end-to-end workflow from request intake through decisioning and audit output.
5. Add tests covering allow, deny, approval-required, and constraint-mismatch outcomes.
6. Add README setup instructions and a clean-room/non-regulated disclaimer.
7. Run validation commands, commit on `main`, and push to `origin main`.
