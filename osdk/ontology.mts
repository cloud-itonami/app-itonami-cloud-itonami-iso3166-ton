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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-ton under ADR-2608130100 and ADR-0093.",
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

export const objRegisteredEntity = defineObject({
  apiName: "RegisteredEntity",
  displayName: "Registered Entity",
  pluralDisplayName: "Registered Entitys",
  description: "A business or company registered with the Ministry of Commerce, Consumer, Trade, Innovation and Labour (MCCTIL) under the Companies Act 1995 or Business Licences Act 2002.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    entityType: str(),
    foreignInvestmentFlag: bool(),
    businessLicenceExpiry: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRecord = defineObject({
  apiName: "ProcurementRecord",
  displayName: "Procurement Record",
  pluralDisplayName: "Procurement Records",
  description: "A public procurement event routed through general public-finance legislation per Public Finance Management Act 2002 s.44 and the Public Procurement Regulations 2015 (amended 22 Feb",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    tenderTitle: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    evaluationMethod: str(),
    awardDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentification = defineObject({
  apiName: "TaxIdentification",
  displayName: "Tax Identification",
  pluralDisplayName: "Tax Identifications",
  description: "A Tax Identification Number (TIN) registration record managed by the Ministry of Revenue and Customs, linked to Consumption Tax Act 2003 obligations.",
  primaryKeyPropertyApiName: "tinId",
  titlePropertyApiName: "tinId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tinId: str(),
    issuanceDate: ts(),
    consumptionTaxRate: dbl(),
    filingStatus: str(),
    lastFilingDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance lifecycle, tracked by the marketentry/phase.cljk module.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    procurementId: str(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryInstrument = defineObject({
  apiName: "StatutoryInstrument",
  displayName: "Statutory Instrument",
  pluralDisplayName: "Statutory Instruments",
  description: "A legislative or regulatory instrument cited in the compliance framework, managed via the statute/facts.cljk module.",
  primaryKeyPropertyApiName: "instrumentId",
  titlePropertyApiName: "instrumentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    instrumentId: str(),
    instrumentName: str(),
    instrumentType: str(),
    enactmentDate: ts(),
    amendmentDate: ts(),
    issuingAuthority: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A governance rule or directive issued by the market-entry-compliance-governor, controlling actor behavior per the blueprint specification.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveName: str(),
    directiveCategory: str(),
    enforcementLevel: str(),
    lastUpdated: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityProcurement = defineLink({
  apiName: "entityProcurement",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityTaxIdentification = defineLink({
  apiName: "entityTaxIdentification",
  one: {
    object: objRegisteredEntity,
    metadata: {
      apiName: "taxIdentifications",
      displayName: "taxIdentifications",
      pluralDisplayName: "taxIdentifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentification,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementPhase = defineLink({
  apiName: "procurementPhase",
  one: {
    object: objProcurementRecord,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "procurementRecord",
      displayName: "procurementRecord",
      pluralDisplayName: "procurementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procurementId",
});

export const linkPhaseStatutoryBasis = defineLink({
  apiName: "phaseStatutoryBasis",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "statutoryInstruments",
      displayName: "statutoryInstruments",
      pluralDisplayName: "statutoryInstruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryInstrument,
    metadata: {
      apiName: "compliancePhase",
      displayName: "compliancePhase",
      pluralDisplayName: "compliancePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkDirectiveGovernedPhase = defineLink({
  apiName: "directiveGovernedPhase",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governingDirective",
      displayName: "governingDirective",
      pluralDisplayName: "governingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const actionRegisterNewEntity = defineCreateObjectAction({
  objectType: objRegisteredEntity,
  apiName: "register-new-entity",
  displayName: "Register New Entity",
  description: "Creates a new RegisteredEntity record in the MCCTIL integrated online registry, validating against Companies Act 1995 and Business Licences Act 2002 requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcurementTender = defineCreateObjectAction({
  objectType: objProcurementRecord,
  apiName: "initiate-procurement-tender",
  displayName: "Initiate Procurement Tender",
  description: "Opens a new procurement tender routed through the Public Finance Management Act 2002 s.44 framework, applying the Public Procurement Regulations 2015 evaluation criteria.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    tenderTitle: reqStr(),
    estimatedValue: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transitions a CompliancePhase from 'in-progress' to 'completed' or 'blocked', enforcing the phase ordering defined in marketentry/phase.cljk.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTaxIdentification = defineCreateObjectAction({
  objectType: objTaxIdentification,
  apiName: "issue-tax-identification",
  displayName: "Issue Tax Identification",
  description: "Issues a new TIN registration under the Ministry of Revenue and Customs, linking the entity to Consumption Tax Act 2003 obligations at the 15% rate.",
  status: "active",
  parameterConfiguration: {
    tinId: reqStr(),
    issuanceDate: reqTs(),
    consumptionTaxRate: reqDbl(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "suspend-governance-directive",
  displayName: "Suspend Governance Directive",
  description: "Sets isActive to false on a GovernanceDirective, halting enforcement of the associated compliance rule pending governor review.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveName: reqStr(),
    directiveCategory: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
