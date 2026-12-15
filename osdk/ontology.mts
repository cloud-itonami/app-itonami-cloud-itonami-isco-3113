import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3113 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMeasurementRecord = defineObject({
  apiName: "MeasurementRecord",
  displayName: "Measurement Record",
  pluralDisplayName: "Measurement Records",
  description: "A single electrical measurement captured by the inspection robot during field testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    instrumentId: str(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionLedgerEntry = defineObject({
  apiName: "InspectionLedgerEntry",
  displayName: "Inspection Ledger Entry",
  pluralDisplayName: "Inspection Ledger Entrys",
  description: "An immutable audit-ledger entry recording a completed inspection event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionDate: ts(),
    outcome: str(),
    technicianActorId: str(),
    governorApprovalId: str(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteAccessLog = defineObject({
  apiName: "SiteAccessLog",
  displayName: "Site Access Log",
  pluralDisplayName: "Site Access Logs",
  description: "A record of robot or personnel access to an electrical site, gated by safety-critical governor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteId: str(),
    accessedAt: ts(),
    exitedAt: ts(),
    accessLevel: str(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyHazardReport = defineObject({
  apiName: "SafetyHazardReport",
  displayName: "Safety Hazard Report",
  pluralDisplayName: "Safety Hazard Reports",
  description: "An escalation record filed when an electrical hazard is detected during field testing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardType: str(),
    severity: str(),
    reportedAt: ts(),
    isResolved: bool(),
    relatedMeasurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval",
  pluralDisplayName: "Governor Approvals",
  description: "An approval or denial issued by the Electrical Engineering Governor for a proposed action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    actionCategory: str(),
    proposingActorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objElectricalSystemRecord = defineObject({
  apiName: "ElectricalSystemRecord",
  displayName: "Electrical System Record",
  pluralDisplayName: "Electrical System Records",
  description: "A persistent record of an electrical system under inspection, maintained by the inspection robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    voltageRating: dbl(),
    lastInspectedAt: ts(),
    isOperational: bool(),
    maintenanceIntervalDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMeasurementBelongsToLedger = defineLink({
  apiName: "measurementBelongsToLedger",
  one: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedgerEntry,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryConcernsSystem = defineLink({
  apiName: "ledgerEntryConcernsSystem",
  one: {
    object: objInspectionLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElectricalSystemRecord,
    metadata: {
      apiName: "systemRecord",
      displayName: "systemRecord",
      pluralDisplayName: "systemRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardReportTriggeredByMeasurement = defineLink({
  apiName: "hazardReportTriggeredByMeasurement",
  one: {
    object: objSafetyHazardReport,
    metadata: {
      apiName: "hazardReports",
      displayName: "hazardReports",
      pluralDisplayName: "hazardReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "measurement",
      displayName: "measurement",
      pluralDisplayName: "measurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovalGatesLedgerEntry = defineLink({
  apiName: "governorApprovalGatesLedgerEntry",
  one: {
    object: objGovernorApproval,
    metadata: {
      apiName: "approvals",
      displayName: "approvals",
      pluralDisplayName: "approvals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedgerEntry,
    metadata: {
      apiName: "ledgerEntryRef4",
      displayName: "ledgerEntryRef4",
      pluralDisplayName: "ledgerEntryRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteAccessLogCoversSystem = defineLink({
  apiName: "siteAccessLogCoversSystem",
  one: {
    object: objSiteAccessLog,
    metadata: {
      apiName: "accessLogs",
      displayName: "accessLogs",
      pluralDisplayName: "accessLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElectricalSystemRecord,
    metadata: {
      apiName: "systemRecordRef5",
      displayName: "systemRecordRef5",
      pluralDisplayName: "systemRecordRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordMeasurement = defineCreateObjectAction({
  objectType: objMeasurementRecord,
  apiName: "record-measurement",
  displayName: "Record Measurement",
  description: "Creates a new measurement record from robot-collected electrical data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileHazardEscalation = defineCreateObjectAction({
  objectType: objSafetyHazardReport,
  apiName: "file-hazard-escalation",
  displayName: "File Hazard Escalation",
  description: "Files a safety-critical hazard escalation requiring governor review before site action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Records the Electrical Engineering Governor's approval or denial of a proposed action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSiteAccess = defineCreateObjectAction({
  objectType: objSiteAccessLog,
  apiName: "log-site-access",
  displayName: "Log Site Access",
  description: "Logs robot or personnel entry into an electrical site, gated by safety-critical approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteId: reqStr(),
    accessedAt: reqTs(),
    exitedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseInspectionLedger = defineCreateObjectAction({
  objectType: objInspectionLedgerEntry,
  apiName: "close-inspection-ledger",
  displayName: "Close Inspection Ledger",
  description: "Finalizes an inspection ledger entry with outcome and governor approval reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionDate: reqTs(),
    outcome: reqStr(),
    technicianActorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
