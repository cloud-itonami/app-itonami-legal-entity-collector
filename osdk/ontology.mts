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
  description: "Common governed interface for cloud-itonami/app-itonami-legal-entity-collector under ADR-2608130100 and ADR-0093.",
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

export const objLegalEntityRecord = defineObject({
  apiName: "LegalEntityRecord",
  displayName: "Legal Entity Record",
  pluralDisplayName: "Legal Entity Records",
  description: "A normalized legal entity extracted from a public registry, conforming to the common schema in schema.cljc.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canonicalName: str(),
    leiCode: str(),
    jurisdictionCode: str(),
    registrationNumber: str(),
    entityStatus: str(),
    incorporationDate: ts(),
    sourceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrySource = defineObject({
  apiName: "RegistrySource",
  displayName: "Registry Source",
  pluralDisplayName: "Registry Sources",
  description: "A public corporate registry or data feed used as a collection source, tracked in sources/catalog.edn.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    jurisdictionCode: str(),
    accessMethod: str(),
    licenseType: str(),
    isActive: bool(),
    blockedReason: str(),
    runId: str(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single execution of the legal entity collector pipeline against one or more registry sources.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    recordsCollected: int(),
    recordsRejected: int(),
    triggeredBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierValidation = defineObject({
  apiName: "IdentifierValidation",
  displayName: "Identifier Validation",
  pluralDisplayName: "Identifier Validations",
  description: "A validation check performed on a legal entity identifier such as CNPJ check digits or LEI MOD 97-10.",
  primaryKeyPropertyApiName: "validationId",
  titlePropertyApiName: "validationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    validationId: str(),
    identifierType: str(),
    identifierValue: str(),
    isValid: bool(),
    validationRule: str(),
    validatedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionStatus = defineObject({
  apiName: "JurisdictionStatus",
  displayName: "Jurisdiction Status",
  pluralDisplayName: "Jurisdiction Statuses",
  description: "Tracking record for whether a jurisdiction is supported, blocked, or pending for legal entity collection.",
  primaryKeyPropertyApiName: "statusId",
  titlePropertyApiName: "statusId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statusId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    supportLevel: str(),
    blockedReason: str(),
    reviewedAt: ts(),
    hasIndividualExclusion: bool(),
    sourceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "An entry in the sources/catalog.edn file describing a registry source and its collection constraints.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    sourceId: str(),
    rateLimitPerMinute: int(),
    dataFormat: str(),
    exclusionRules: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceProvidesRecord = defineLink({
  apiName: "sourceProvidesRecord",
  one: {
    object: objRegistrySource,
    metadata: {
      apiName: "collectedRecords",
      displayName: "collectedRecords",
      pluralDisplayName: "collectedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "providingSource",
      displayName: "providingSource",
      pluralDisplayName: "providingSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkRunTargetsSource = defineLink({
  apiName: "runTargetsSource",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "targetedSources",
      displayName: "targetedSources",
      pluralDisplayName: "targetedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrySource,
    metadata: {
      apiName: "targetingRun",
      displayName: "targetingRun",
      pluralDisplayName: "targetingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRecordHasValidation = defineLink({
  apiName: "recordHasValidation",
  one: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "validationEvents",
      displayName: "validationEvents",
      pluralDisplayName: "validationEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentifierValidation,
    metadata: {
      apiName: "validatedRecord",
      displayName: "validatedRecord",
      pluralDisplayName: "validatedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceCoversJurisdiction = defineLink({
  apiName: "sourceCoversJurisdiction",
  one: {
    object: objRegistrySource,
    metadata: {
      apiName: "jurisdictionStatuses",
      displayName: "jurisdictionStatuses",
      pluralDisplayName: "jurisdictionStatuses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionStatus,
    metadata: {
      apiName: "coveredSource",
      displayName: "coveredSource",
      pluralDisplayName: "coveredSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkCatalogEntryDescribesSource = defineLink({
  apiName: "catalogEntryDescribesSource",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "describedSources",
      displayName: "describedSources",
      pluralDisplayName: "describedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrySource,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const actionRegisterLegalEntity = defineCreateObjectAction({
  objectType: objLegalEntityRecord,
  apiName: "register-legal-entity",
  displayName: "Register Legal Entity",
  description: "Create or upsert a normalized legal entity record from a registry extraction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canonicalName: reqStr(),
    leiCode: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateIdentifier = defineCreateObjectAction({
  objectType: objIdentifierValidation,
  apiName: "validate-identifier",
  displayName: "Validate Identifier",
  description: "Run a check-digit or MOD 97-10 validation on a legal entity identifier.",
  status: "active",
  parameterConfiguration: {
    validationId: reqStr(),
    identifierType: reqStr(),
    identifierValue: reqStr(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartCollectionRun = defineCreateObjectAction({
  objectType: objCollectionRun,
  apiName: "start-collection-run",
  displayName: "Start Collection Run",
  description: "Initiate a new collection run against specified registry sources.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionStatus = defineCreateObjectAction({
  objectType: objJurisdictionStatus,
  apiName: "update-jurisdiction-status",
  displayName: "Update Jurisdiction Status",
  description: "Change the support level or blocked reason for a jurisdiction.",
  status: "active",
  parameterConfiguration: {
    statusId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    supportLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncRegistrySource = defineCreateObjectAction({
  objectType: objRegistrySource,
  apiName: "sync-registry-source",
  displayName: "Sync Registry Source",
  description: "Trigger a data synchronization for a registry source and update lastSyncedAt.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    jurisdictionCode: reqStr(),
    accessMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
