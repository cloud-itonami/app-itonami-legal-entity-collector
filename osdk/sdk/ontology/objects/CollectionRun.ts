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

export namespace CollectionRun {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'recordsCollected'
    | 'recordsRejected'
    | 'runId'
    | 'startedAt'
    | 'status'
    | 'triggeredBy'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly targetedSources: RegistrySource.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'RecordsCollected'
     */
    readonly recordsCollected: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordsRejected'
     */
    readonly recordsRejected: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggeredBy'
     */
    readonly triggeredBy: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CollectionRun, CollectionRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRun.Props = keyof CollectionRun.Props,
  > = $Osdk.Instance<CollectionRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRun.Props = keyof CollectionRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionRun.ObjectSet;
    props: CollectionRun.Props;
    linksType: CollectionRun.Links;
    strictProps: CollectionRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'CollectionRun';
    description: 'A single execution of the legal entity collector pipeline against one or more registry sources.';
    displayName: 'Collection Run';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      targetedSources: $ObjectMetadata.Link<RegistrySource, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RecordsCollected'
       */
      recordsCollected: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordsRejected'
       */
      recordsRejected: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggeredBy'
       */
      triggeredBy: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CollectionRun';
    status: 'ACTIVE';
    titleProperty: 'runId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionRun = {
  type: 'object',
  apiName: 'CollectionRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionRun',
  },
} satisfies CollectionRun & { internalDoNotUseMetadata: { rid: string } } as CollectionRun;
