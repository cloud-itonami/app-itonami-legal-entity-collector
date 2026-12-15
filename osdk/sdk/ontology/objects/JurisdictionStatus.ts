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

export namespace JurisdictionStatus {
  export type PropertyKeys =
    | 'blockedReason'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasIndividualExclusion'
    | 'jurisdictionCode'
    | 'jurisdictionName'
    | 'reviewedAt'
    | 'sourceId'
    | 'statusId'
    | 'supportLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredSource: $SingleLinkAccessor<RegistrySource>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockedReason'
     */
    readonly blockedReason: $PropType['string'] | undefined;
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
     *   display name: 'HasIndividualExclusion'
     */
    readonly hasIndividualExclusion: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionName'
     */
    readonly jurisdictionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedAt'
     */
    readonly reviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceId'
     */
    readonly sourceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatusId'
     */
    readonly statusId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SupportLevel'
     */
    readonly supportLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JurisdictionStatus, JurisdictionStatus.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionStatus.Props = keyof JurisdictionStatus.Props,
  > = $Osdk.Instance<JurisdictionStatus, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionStatus.Props = keyof JurisdictionStatus.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JurisdictionStatus extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JurisdictionStatus';
  primaryKeyApiName: 'statusId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JurisdictionStatus.ObjectSet;
    props: JurisdictionStatus.Props;
    linksType: JurisdictionStatus.Links;
    strictProps: JurisdictionStatus.StrictProps;
    requiredProps: 'statusId';
    apiName: 'JurisdictionStatus';
    description: 'Tracking record for whether a jurisdiction is supported, blocked, or pending for legal entity collection.';
    displayName: 'Jurisdiction Status';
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
      coveredSource: $ObjectMetadata.Link<RegistrySource, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'statusId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockedReason'
       */
      blockedReason: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HasIndividualExclusion'
       */
      hasIndividualExclusion: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionName'
       */
      jurisdictionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedAt'
       */
      reviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceId'
       */
      sourceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatusId'
       */
      statusId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportLevel'
       */
      supportLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JurisdictionStatus';
    status: 'ACTIVE';
    titleProperty: 'statusId';
    type: 'object';
    visibility: undefined;
  };
}

export const JurisdictionStatus = {
  type: 'object',
  apiName: 'JurisdictionStatus',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statusId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JurisdictionStatus',
  },
} satisfies JurisdictionStatus & { internalDoNotUseMetadata: { rid: string } } as JurisdictionStatus;
