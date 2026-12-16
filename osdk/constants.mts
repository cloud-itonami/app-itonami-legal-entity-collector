export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-entity-collector" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-collector-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalentitycollector" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalEntityCollector" as const;
export const ONTOLOGY_DISPLAY_NAME = "Legal Entity Collector Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for collecting, validating, and normalizing legal entity data from public registries across multiple jurisdictions using the Itonami common schema." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "legalEntityCollectorToRepositoryAnchor",
    "fromObject": "LegalEntityRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "legalEntityCollectorToCanonicalParent",
    "fromObject": "LegalEntityRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-entity-collector-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalEntityRecord": "entityId",
  "CollectionRun": "runId",
  "RegistrySource": "sourceId",
  "JurisdictionStatus": "jurisdictionCode",
  "IdentifierValidation": "validationId",
  "SourceCatalogEntry": "catalogEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-entity": {
    "objectType": "LegalEntityRecord",
    "primaryKey": "entityId"
  },
  "start-collection-run": {
    "objectType": "CollectionRun",
    "primaryKey": "runId"
  },
  "sync-registry-source": {
    "objectType": "RegistrySource",
    "primaryKey": "sourceId"
  },
  "update-jurisdiction-status": {
    "objectType": "JurisdictionStatus",
    "primaryKey": "jurisdictionCode"
  },
  "validate-identifier": {
    "objectType": "IdentifierValidation",
    "primaryKey": "validationId"
  },
  "document-source-catalog": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "catalogEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
