import type { AuthorizationDataSet } from "./types.js";

export const seedData: AuthorizationDataSet = {
  agents: [
    {
      id: "agent-support-triage",
      name: "Support Triage Agent",
      owner: "Customer Operations",
      trustTier: "team",
      allowedScopes: ["tickets:read", "tickets:update", "customer:lookup"]
    },
    {
      id: "agent-release-copilot",
      name: "Release Copilot",
      owner: "Platform Engineering",
      trustTier: "production",
      allowedScopes: ["deploy:write", "config:read", "incident:rollback"]
    },
    {
      id: "agent-research-notes",
      name: "Research Notes Agent",
      owner: "Product Research",
      trustTier: "sandbox",
      allowedScopes: ["docs:read", "public-demo:read"]
    }
  ],
  resources: [
    {
      id: "res-staging-ticket-queue",
      name: "Staging Ticket Queue",
      service: "SupportDesk Sandbox",
      environment: "staging",
      dataClass: "internal"
    },
    {
      id: "res-prod-release-orchestrator",
      name: "Production Release Orchestrator",
      service: "Deployment Control Plane",
      environment: "production",
      dataClass: "restricted"
    },
    {
      id: "res-prod-data-export",
      name: "Production Data Export Job",
      service: "Analytics Warehouse",
      environment: "production",
      dataClass: "restricted"
    },
    {
      id: "res-dev-knowledge-base",
      name: "Developer Knowledge Base",
      service: "Docs Portal",
      environment: "development",
      dataClass: "public"
    }
  ],
  policies: [
    {
      id: "pol-ticket-triage-staging",
      name: "Support triage in staging",
      resourceId: "res-staging-ticket-queue",
      action: "update_ticket",
      requiredScope: "tickets:update",
      allowedEnvironments: ["staging"],
      maxRiskWithoutApproval: "medium",
      approvalGroup: "support-leads"
    },
    {
      id: "pol-prod-release-approval",
      name: "Production release approval gate",
      resourceId: "res-prod-release-orchestrator",
      action: "deploy_release",
      requiredScope: "deploy:write",
      allowedEnvironments: ["production"],
      maxRiskWithoutApproval: "medium",
      approvalGroup: "platform-approvers"
    },
    {
      id: "pol-dev-docs-read",
      name: "Development docs read access",
      resourceId: "res-dev-knowledge-base",
      action: "read_docs",
      requiredScope: "docs:read",
      allowedEnvironments: ["development"],
      maxRiskWithoutApproval: "low"
    },
    {
      id: "pol-export-restricted-data",
      name: "Restricted data export deny-by-default",
      resourceId: "res-prod-data-export",
      action: "export_dataset",
      requiredScope: "data:export",
      allowedEnvironments: ["production"],
      maxRiskWithoutApproval: "low",
      approvalGroup: "data-governance",
      deniedDataClasses: ["restricted"]
    }
  ],
  requests: [
    {
      id: "req-001",
      timestamp: "2026-06-08T09:00:00.000Z",
      agentId: "agent-support-triage",
      resourceId: "res-staging-ticket-queue",
      action: "update_ticket",
      environment: "staging",
      risk: "low",
      reason: "Summarize and label a synthetic support ticket in the staging queue."
    },
    {
      id: "req-002",
      timestamp: "2026-06-08T09:04:00.000Z",
      agentId: "agent-research-notes",
      resourceId: "res-staging-ticket-queue",
      action: "update_ticket",
      environment: "staging",
      risk: "low",
      reason: "Try to update a ticket without the required operational scope."
    },
    {
      id: "req-003",
      timestamp: "2026-06-08T09:08:00.000Z",
      agentId: "agent-release-copilot",
      resourceId: "res-prod-release-orchestrator",
      action: "deploy_release",
      environment: "production",
      risk: "high",
      reason: "Prepare a production release that needs a human approval gate."
    },
    {
      id: "req-004",
      timestamp: "2026-06-08T09:12:00.000Z",
      agentId: "agent-release-copilot",
      resourceId: "res-prod-release-orchestrator",
      action: "deploy_release",
      environment: "production",
      risk: "high",
      reason: "Retry the production release after synthetic human approval."
    },
    {
      id: "req-005",
      timestamp: "2026-06-08T09:16:00.000Z",
      agentId: "agent-support-triage",
      resourceId: "res-prod-data-export",
      action: "export_dataset",
      environment: "production",
      risk: "high",
      reason: "Attempt to export a restricted synthetic dataset without data-governance scope."
    },
    {
      id: "req-006",
      timestamp: "2026-06-08T09:20:00.000Z",
      agentId: "agent-research-notes",
      resourceId: "res-dev-knowledge-base",
      action: "read_docs",
      environment: "development",
      risk: "low",
      reason: "Read public synthetic documentation in a development environment."
    }
  ],
  approvals: [
    {
      requestId: "req-004",
      group: "platform-approvers",
      approver: "morgan.platform@example.test",
      approved: true,
      note: "Synthetic approval after reviewing release checklist."
    }
  ]
};
