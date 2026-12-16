import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegistrySource } from './RegistrySource.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SourceCatalogEntry {
  export type PropertyKeys =
    | 'accessUrl'
    | 'blockReason'
    | 'canonicalTargetId'
    | 'catalogEntryId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBlocked'
    | 'jurisdictionCode'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceName'
    | 'termsSummary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly describedSources: RegistrySource.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccessUrl'
     */
    readonly accessUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BlockReason'
     */
    readonly blockReason: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBlocked'
     */
    readonly isBlocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceName'
     */
    readonly sourceName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermsSummary'
     */
    readonly termsSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SourceCatalogEntry, SourceCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceCatalogEntry.Props = keyof SourceCatalogEntry.Props,
  > = $Osdk.Instance<SourceCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceCatalogEntry.Props = keyof SourceCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceCatalogEntry';
  primaryKeyApiName: 'catalogEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceCatalogEntry.ObjectSet;
    props: SourceCatalogEntry.Props;
    linksType: SourceCatalogEntry.Links;
    strictProps: SourceCatalogEntry.StrictProps;
    requiredProps: 'catalogEntryId';
    apiName: 'SourceCatalogEntry';
    description: 'A catalog entry documenting a data source including its terms, constraints, and collection feasibility.';
    displayName: 'Source Catalog Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      describedSources: $ObjectMetadata.Link<RegistrySource, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'catalogEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccessUrl'
       */
      accessUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BlockReason'
       */
      blockReason: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBlocked'
       */
      isBlocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceName'
       */
      sourceName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermsSummary'
       */
      termsSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SourceCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'catalogEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceCatalogEntry = {
  type: 'object',
  apiName: 'SourceCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'catalogEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceCatalogEntry',
  },
} satisfies SourceCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as SourceCatalogEntry;
