import { evaluateBatch } from "./authorization.js";
import { seedData } from "./seedData.js";
import type { AuthorizationDecision } from "./types.js";

const decisions = evaluateBatch(seedData);

console.log("Clawvisor clean-room authorization demo");
console.log("Synthetic workflow: request intake -> policy decision -> audit output");
console.log("");

for (const decision of decisions) {
  printDecision(decision);
}

console.log("Audit trail");
console.table(
  decisions.map((decision) => ({
    auditId: decision.auditEntry.id,
    requestId: decision.auditEntry.requestId,
    actor: decision.auditEntry.actor,
    action: decision.auditEntry.action,
    status: decision.auditEntry.status
  }))
);

function printDecision(decision: AuthorizationDecision): void {
  const agentName = decision.agent?.name ?? "Unknown agent";
  const resourceName = decision.resource?.name ?? "Unknown resource";
  const policyName = decision.policy?.name ?? "No matched policy";

  console.log(`${decision.requestId}: ${decision.status.toUpperCase()}`);
  console.log(`  Agent: ${agentName}`);
  console.log(`  Resource: ${resourceName}`);
  console.log(`  Policy: ${policyName}`);
  console.log(`  Reason: ${decision.reasons.join(" ")}`);
  console.log("");
}
