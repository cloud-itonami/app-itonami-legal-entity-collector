import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLegalEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityStatus: {
      displayName: 'EntityStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leiCode: {
      displayName: 'LeiCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationId: {
      displayName: 'ValidationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create a new legal entity record from collected registry data, applying the Itonami common schema normalization.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly leiCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new legal entity record from collected registry data, applying the Itonami common schema normalization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLegalEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLegalEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new legal entity record from collected registry data, applying the Itonami common schema normalization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [entityStatus]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [incorporationDate]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} [leiCode]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [validationId]
 */
export interface registerLegalEntity extends ActionDefinition<registerLegalEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLegalEntity';
    description: 'Create a new legal entity record from collected registry data, applying the Itonami common schema normalization.';
    displayName: 'Register Legal Entity';
    modifiedEntities: {
      LegalEntityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLegalEntity.ParamsDefinition;
    rid: 'ri.action.register-legal-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-legal-entity';

    signatures: registerLegalEntity.Signatures;
  };
  apiName: 'registerLegalEntity';
  type: 'action';
  unsanitizedApiName: 'register-legal-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLegalEntity: registerLegalEntity = {
  apiName: 'registerLegalEntity',
  type: 'action',
  unsanitizedApiName: 'register-legal-entity',
  osdkMetadata: $osdkMetadata,
};
