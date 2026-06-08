import type {
  AccessRequest,
  ApprovalRecord,
  AuthorizationDataSet,
  AuthorizationDecision,
  DecisionStatus,
  PolicyRule,
  RiskLevel
} from "./types.js";

const riskRank: Record<RiskLevel, number> = {
  low: 1,
  medium: 2,
  high: 3
};

export function evaluateAuthorization(
  request: AccessRequest,
  data: AuthorizationDataSet,
  approval?: ApprovalRecord
): AuthorizationDecision {
  const reasons: string[] = [];
  const agent = data.agents.find((candidate) => candidate.id === request.agentId);
  const resource = data.resources.find((candidate) => candidate.id === request.resourceId);

  if (!agent) {
    reasons.push(`Unknown agent '${request.agentId}'.`);
    return buildDecision(request, "denied", reasons);
  }

  if (!resource) {
    reasons.push(`Unknown resource '${request.resourceId}'.`);
    return buildDecision(request, "denied", reasons, { agent });
  }

  const policy = findPolicy(request, data.policies);

  if (!policy) {
    reasons.push(`No policy matched action '${request.action}' on resource '${resource.id}'.`);
    return buildDecision(request, "denied", reasons, { agent, resource });
  }

  if (resource.environment !== request.environment) {
    reasons.push(`Resource belongs to ${resource.environment}, not ${request.environment}.`);
  }

  if (!policy.allowedEnvironments.includes(request.environment)) {
    reasons.push(`Policy '${policy.id}' does not allow ${request.environment} access.`);
  }

  if (!agent.allowedScopes.includes(policy.requiredScope)) {
    reasons.push(`Agent is missing required scope '${policy.requiredScope}'.`);
  }

  if (policy.deniedDataClasses?.includes(resource.dataClass)) {
    reasons.push(`Policy '${policy.id}' blocks ${resource.dataClass} data.`);
  }

  if (reasons.length > 0) {
    return buildDecision(request, "denied", reasons, { agent, resource, policy });
  }

  if (riskRank[request.risk] > riskRank[policy.maxRiskWithoutApproval]) {
    if (!policy.approvalGroup) {
      reasons.push(`Risk '${request.risk}' exceeds policy threshold and no approval group is configured.`);
      return buildDecision(request, "denied", reasons, { agent, resource, policy });
    }

    if (!approval) {
      reasons.push(`Risk '${request.risk}' requires approval from '${policy.approvalGroup}'.`);
      return buildDecision(request, "needs_approval", reasons, { agent, resource, policy });
    }

    if (approval.group !== policy.approvalGroup) {
      reasons.push(`Approval came from '${approval.group}', expected '${policy.approvalGroup}'.`);
      return buildDecision(request, "denied", reasons, { agent, resource, policy, approval });
    }

    if (!approval.approved) {
      reasons.push(`Approval from '${approval.approver}' was rejected.`);
      return buildDecision(request, "denied", reasons, { agent, resource, policy, approval });
    }

    reasons.push(`Approved by ${approval.approver} from ${approval.group}.`);
  }

  reasons.push(`Policy '${policy.id}' allowed '${request.action}' for '${agent.id}'.`);
  return buildDecision(request, "allowed", reasons, { agent, resource, policy, approval });
}

export function evaluateBatch(data: AuthorizationDataSet): AuthorizationDecision[] {
  return data.requests.map((request) => {
    const approval = data.approvals.find((candidate) => candidate.requestId === request.id);
    return evaluateAuthorization(request, data, approval);
  });
}

function findPolicy(request: AccessRequest, policies: PolicyRule[]): PolicyRule | undefined {
  return policies.find((policy) => {
    const resourceMatches = policy.resourceId === "*" || policy.resourceId === request.resourceId;
    const actionMatches = policy.action === "*" || policy.action === request.action;
    return resourceMatches && actionMatches;
  });
}

function buildDecision(
  request: AccessRequest,
  status: DecisionStatus,
  reasons: string[],
  details: Partial<AuthorizationDecision> = {}
): AuthorizationDecision {
  return {
    requestId: request.id,
    status,
    reasons,
    agent: details.agent,
    resource: details.resource,
    policy: details.policy,
    approval: details.approval,
    auditEntry: {
      id: `audit-${request.id}`,
      requestId: request.id,
      timestamp: request.timestamp,
      actor: request.agentId,
      resourceId: request.resourceId,
      action: request.action,
      status,
      reasons
    }
  };
}
