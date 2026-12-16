<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-legal-entity-collector — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-entity-collector-v1`
- **Display Name**: Legal Entity Collector Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `legalEntityCollectorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `legalEntityCollectorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegalEntityRecord` (PK: `entityId`) — A normalized legal entity record conforming to the Itonami common schema, sourced from a public registry.
- `CollectionRun` (PK: `runId`) — A single execution of the legal entity collection pipeline against one or more registry sources.
- `RegistrySource` (PK: `sourceId`) — A public registry source configured for legal entity data collection.
- `JurisdictionStatus` (PK: `jurisdictionCode`) — Tracking record for the availability and accessibility of a jurisdiction's public registry.
- `IdentifierValidation` (PK: `validationId`) — Validation result for a legal entity identifier against checksum or format rules.
- `SourceCatalogEntry` (PK: `catalogEntryId`) — A catalog entry documenting a data source including its terms, constraints, and collection feasibility.
