import assert from "node:assert/strict";
import test from "node:test";
import { evaluateAuthorization } from "./authorization.js";
import { seedData } from "./seedData.js";
import type { AccessRequest } from "./types.js";

test("allows a scoped low-risk request", () => {
  const request = mustFindRequest("req-001");
  const decision = evaluateAuthorization(request, seedData);

  assert.equal(decision.status, "allowed");
  assert.equal(decision.policy?.id, "pol-ticket-triage-staging");
  assert.match(decision.reasons.join(" "), /allowed/);
});

test("denies an agent without the required scope", () => {
  const request = mustFindRequest("req-002");
  const decision = evaluateAuthorization(request, seedData);

  assert.equal(decision.status, "denied");
  assert.match(decision.reasons.join(" "), /missing required scope 'tickets:update'/);
});

test("requires approval when risk exceeds the policy threshold", () => {
  const request = mustFindRequest("req-003");
  const decision = evaluateAuthorization(request, seedData);

  assert.equal(decision.status, "needs_approval");
  assert.match(decision.reasons.join(" "), /requires approval from 'platform-approvers'/);
});

test("allows a high-risk request with a matching approval", () => {
  const request = mustFindRequest("req-004");
  const approval = seedData.approvals.find((candidate) => candidate.requestId === request.id);
  const decision = evaluateAuthorization(request, seedData, approval);

  assert.equal(decision.status, "allowed");
  assert.equal(decision.approval?.group, "platform-approvers");
  assert.match(decision.reasons.join(" "), /Approved by/);
});

test("denies a request for the wrong environment", () => {
  const request: AccessRequest = {
    ...mustFindRequest("req-001"),
    id: "req-test-wrong-environment",
    environment: "production"
  };
  const decision = evaluateAuthorization(request, seedData);

  assert.equal(decision.status, "denied");
  assert.match(decision.reasons.join(" "), /Resource belongs to staging, not production/);
});

test("keeps an audit entry for every decision", () => {
  const request = mustFindRequest("req-005");
  const decision = evaluateAuthorization(request, seedData);

  assert.equal(decision.auditEntry.id, "audit-req-005");
  assert.equal(decision.auditEntry.status, decision.status);
  assert.deepEqual(decision.auditEntry.reasons, decision.reasons);
});

function mustFindRequest(id: string): AccessRequest {
  const request = seedData.requests.find((candidate) => candidate.id === id);

  if (!request) {
    throw new Error(`Missing seeded request '${id}'.`);
  }

  return request;
}
