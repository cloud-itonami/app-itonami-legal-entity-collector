import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalEntityRecord = defineObject({
  apiName: "LegalEntityRecord",
  displayName: "Legal Entity Record",
  pluralDisplayName: "Legal Entity Records",
  description: "A normalized legal entity record conforming to the Itonami common schema, sourced from a public registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    registrationNumber: str(),
    leiCode: str(),
    entityStatus: str(),
    incorporationDate: ts(),
    runId: str(),
    sourceId: str(),
    validationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single execution of the legal entity collection pipeline against one or more registry sources.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistrySource = defineObject({
  apiName: "RegistrySource",
  displayName: "Registry Source",
  pluralDisplayName: "Registry Sources",
  description: "A public registry source configured for legal entity data collection.",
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
    rateLimitPerMinute: int(),
    catalogEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionStatus = defineObject({
  apiName: "JurisdictionStatus",
  displayName: "Jurisdiction Status",
  pluralDisplayName: "Jurisdiction Statuses",
  description: "Tracking record for the availability and accessibility of a jurisdiction's public registry.",
  primaryKeyPropertyApiName: "jurisdictionCode",
  titlePropertyApiName: "jurisdictionCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionCode: str(),
    jurisdictionName: str(),
    status: str(),
    blockedReason: str(),
    lastVerifiedAt: ts(),
    dataVolumeEstimate: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentifierValidation = defineObject({
  apiName: "IdentifierValidation",
  displayName: "Identifier Validation",
  pluralDisplayName: "Identifier Validations",
  description: "Validation result for a legal entity identifier against checksum or format rules.",
  primaryKeyPropertyApiName: "validationId",
  titlePropertyApiName: "validationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    validationId: str(),
    identifierType: str(),
    identifierValue: str(),
    isValid: bool(),
    validationMethod: str(),
    validatedAt: ts(),
    relatedEntityId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A catalog entry documenting a data source including its terms, constraints, and collection feasibility.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    sourceName: str(),
    jurisdictionCode: str(),
    accessUrl: str(),
    termsSummary: str(),
    isBlocked: bool(),
    blockReason: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunCollectedRecords = defineLink({
  apiName: "runCollectedRecords",
  one: {
    object: objCollectionRun,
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
      apiName: "originatingRun",
      displayName: "originatingRun",
      pluralDisplayName: "originatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkSourceProducedRecord = defineLink({
  apiName: "sourceProducedRecord",
  one: {
    object: objRegistrySource,
    metadata: {
      apiName: "producedRecords",
      displayName: "producedRecords",
      pluralDisplayName: "producedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "sourceRegistry",
      displayName: "sourceRegistry",
      pluralDisplayName: "sourceRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkJurisdictionGovernsSource = defineLink({
  apiName: "jurisdictionGovernsSource",
  one: {
    object: objJurisdictionStatus,
    metadata: {
      apiName: "governedSources",
      displayName: "governedSources",
      pluralDisplayName: "governedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistrySource,
    metadata: {
      apiName: "governingJurisdiction",
      displayName: "governingJurisdiction",
      pluralDisplayName: "governingJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionCode",
});

export const linkValidationLinkedToEntity = defineLink({
  apiName: "validationLinkedToEntity",
  one: {
    object: objIdentifierValidation,
    metadata: {
      apiName: "validations",
      displayName: "validations",
      pluralDisplayName: "validations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "validatedEntity",
      displayName: "validatedEntity",
      pluralDisplayName: "validatedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "validationId",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "legalEntityCollectorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "legalEntityCollectorGovernedRecords",
      displayName: "legalEntityCollectorGovernedRecords",
      pluralDisplayName: "legalEntityCollectorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "legalEntityCollectorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "legalEntityCollectorDomainItems",
      displayName: "legalEntityCollectorDomainItems",
      pluralDisplayName: "legalEntityCollectorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntityRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterLegalEntity = defineCreateObjectAction({
  objectType: objLegalEntityRecord,
  apiName: "register-legal-entity",
  displayName: "Register Legal Entity",
  description: "Create a new legal entity record from collected registry data, applying the Itonami common schema normalization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    registrationNumber: reqStr(),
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
  description: "Initiate a new collection run against configured registry sources for the specified jurisdictions.",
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

export const actionSyncRegistrySource = defineCreateObjectAction({
  objectType: objRegistrySource,
  apiName: "sync-registry-source",
  displayName: "Sync Registry Source",
  description: "Trigger a synchronization of a registry source to refresh its lastSyncedAt timestamp and pull incremental data.",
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

export const actionUpdateJurisdictionStatus = defineCreateObjectAction({
  objectType: objJurisdictionStatus,
  apiName: "update-jurisdiction-status",
  displayName: "Update Jurisdiction Status",
  description: "Update the accessibility status of a jurisdiction's public registry, including block/unblock decisions.",
  status: "active",
  parameterConfiguration: {
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    status: reqStr(),
    blockedReason: reqStr(),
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
  description: "Run checksum or format validation on a legal entity identifier (corporate number, LEI, VAT) and record the result.",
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

export const actionDocumentSourceCatalog = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "document-source-catalog",
  displayName: "Document Source Catalog",
  description: "Create or update a catalog entry documenting a data source's terms, constraints, and collection feasibility.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    sourceName: reqStr(),
    jurisdictionCode: reqStr(),
    accessUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
