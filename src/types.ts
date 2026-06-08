export type Environment = "development" | "staging" | "production";

export type RiskLevel = "low" | "medium" | "high";

export type TrustTier = "sandbox" | "team" | "production";

export type DataClass = "public" | "internal" | "restricted";

export type DecisionStatus = "allowed" | "denied" | "needs_approval";

export interface AgentProfile {
  id: string;
  name: string;
  owner: string;
  trustTier: TrustTier;
  allowedScopes: string[];
}

export interface ResourceProfile {
  id: string;
  name: string;
  service: string;
  environment: Environment;
  dataClass: DataClass;
}

export interface PolicyRule {
  id: string;
  name: string;
  resourceId: string | "*";
  action: string | "*";
  requiredScope: string;
  allowedEnvironments: Environment[];
  maxRiskWithoutApproval: RiskLevel;
  approvalGroup?: string;
  deniedDataClasses?: DataClass[];
}

export interface AccessRequest {
  id: string;
  timestamp: string;
  agentId: string;
  resourceId: string;
  action: string;
  environment: Environment;
  risk: RiskLevel;
  reason: string;
}

export interface ApprovalRecord {
  requestId: string;
  group: string;
  approver: string;
  approved: boolean;
  note: string;
}

export interface AuthorizationDataSet {
  agents: AgentProfile[];
  resources: ResourceProfile[];
  policies: PolicyRule[];
  requests: AccessRequest[];
  approvals: ApprovalRecord[];
}

export interface AuditEntry {
  id: string;
  requestId: string;
  timestamp: string;
  actor: string;
  resourceId: string;
  action: string;
  status: DecisionStatus;
  reasons: string[];
}

export interface AuthorizationDecision {
  requestId: string;
  status: DecisionStatus;
  agent?: AgentProfile;
  resource?: ResourceProfile;
  policy?: PolicyRule;
  approval?: ApprovalRecord;
  reasons: string[];
  auditEntry: AuditEntry;
}
