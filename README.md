# Clawvisor Public Clean-Room Demo

This repository contains a clean-room TypeScript demo for Clawvisor, an authorization layer for AI agents. It uses synthetic agents, resources, policies, approvals, and audit entries to demonstrate an end-to-end authorization workflow.

## What It Demonstrates

- Agent request intake with scoped identities.
- Policy matching by resource, action, environment, and required scope.
- Risk-based escalation to a synthetic approval group.
- Deny-by-default behavior for missing scope, mismatched environment, and restricted data export attempts.
- Audit trail generation for every decision.

## Clean-Room Disclaimer

This project is a public, synthetic implementation based only on high-level public descriptions. It does not copy proprietary source, private data, trademarks, logos, branding, marketing copy, visual design, or assets.

This demo is not a production authorization system. It does not integrate with real platforms, credentials, customer data, communication systems, payment systems, legal workflows, clinical systems, financial systems, certification workflows, or regulated services. Do not use it to make real access-control decisions.

## Setup

```bash
npm install
```

## Run The Demo

```bash
npm run demo
```

The demo prints each seeded request, the matched policy, the authorization decision, and the generated audit trail.

## Validate

```bash
npm run check
npm test
```

## Project Structure

- `PLAN.md` - clean-room scope and implementation milestones.
- `src/types.ts` - TypeScript domain types.
- `src/seedData.ts` - synthetic agents, resources, policies, requests, and approvals.
- `src/authorization.ts` - authorization and audit decision engine.
- `src/authorization.test.ts` - validation tests for allow, deny, approval, and audit outcomes.
- `src/index.ts` - CLI demo entry point.

## Repository

Public repo: https://github.com/PalmerMichaels/clawvisor-public
