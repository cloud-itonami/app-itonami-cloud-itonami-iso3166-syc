export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-syc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sycmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Syc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Seychelles Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service in Seychelles, governing operator registration, procurement tender participation, and regulatory compliance across the Public" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/syc-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementTender": "tenderId",
  "ComplianceRule": "ruleId",
  "RegistrationPhase": "phaseId",
  "ComplianceGovernor": "governorId",
  "StatuteRecord": "statuteId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "advance-registration-phase": {
    "objectType": "RegistrationPhase",
    "primaryKey": "phaseId"
  },
  "submit-tender-bid": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "run-compliance-audit": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "governorId"
  },
  "ingest-statute-record": {
    "objectType": "StatuteRecord",
    "primaryKey": "statuteId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
