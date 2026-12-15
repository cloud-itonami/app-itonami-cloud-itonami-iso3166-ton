export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ton" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tonmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ton" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tonga Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance in the Kingdom of Tonga, covering business registration, procurement routing, tax identification, and statutory phase tracking under the Pub" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ton-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegisteredEntity": "entityId",
  "ProcurementRecord": "procurementId",
  "TaxIdentification": "tinId",
  "CompliancePhase": "phaseId",
  "StatutoryInstrument": "instrumentId",
  "GovernanceDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-entity": {
    "objectType": "RegisteredEntity",
    "primaryKey": "entityId"
  },
  "initiate-procurement-tender": {
    "objectType": "ProcurementRecord",
    "primaryKey": "procurementId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "issue-tax-identification": {
    "objectType": "TaxIdentification",
    "primaryKey": "tinId"
  },
  "suspend-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
