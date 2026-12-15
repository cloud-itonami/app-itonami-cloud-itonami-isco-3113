export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3113" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.electricalfieldinspection" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3113" as const;
export const ONTOLOGY_DISPLAY_NAME = "Electrical Engineering Technician Inspection Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3113 electrical field testing and inspection management, where a robot performs measurement and logging under an independent Electrical Engineering Governor." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/electrical-field-inspection-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MeasurementRecord": "entityId",
  "InspectionLedgerEntry": "entityId",
  "SiteAccessLog": "entityId",
  "SafetyHazardReport": "entityId",
  "GovernorApproval": "entityId",
  "ElectricalSystemRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-measurement": {
    "objectType": "MeasurementRecord",
    "primaryKey": "entityId"
  },
  "file-hazard-escalation": {
    "objectType": "SafetyHazardReport",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorApproval",
    "primaryKey": "entityId"
  },
  "log-site-access": {
    "objectType": "SiteAccessLog",
    "primaryKey": "entityId"
  },
  "close-inspection-ledger": {
    "objectType": "InspectionLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
