export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-entity-collector" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-collector-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalentitycollector" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalEntityCollector" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Legal Entity Collector" as const;
export const ONTOLOGY_SUMMARY = "Ontology for collecting, normalizing, and tracking legal entity records from public corporate registries across multiple jurisdictions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "RegistrySource": "sourceId",
  "CollectionRun": "runId",
  "IdentifierValidation": "validationId",
  "JurisdictionStatus": "statusId",
  "SourceCatalogEntry": "catalogEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-legal-entity": {
    "objectType": "LegalEntityRecord",
    "primaryKey": "entityId"
  },
  "validate-identifier": {
    "objectType": "IdentifierValidation",
    "primaryKey": "validationId"
  },
  "start-collection-run": {
    "objectType": "CollectionRun",
    "primaryKey": "runId"
  },
  "update-jurisdiction-status": {
    "objectType": "JurisdictionStatus",
    "primaryKey": "statusId"
  },
  "sync-registry-source": {
    "objectType": "RegistrySource",
    "primaryKey": "sourceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
