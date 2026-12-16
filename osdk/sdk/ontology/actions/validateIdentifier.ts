import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateIdentifier {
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
    identifierType: {
      displayName: 'IdentifierType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    identifierValue: {
      displayName: 'IdentifierValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relatedEntityId: {
      displayName: 'RelatedEntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    validatedAt: {
      displayName: 'ValidatedAt';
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
      nullable: false;
      type: 'string';
    };
    validationMethod: {
      displayName: 'ValidationMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Run checksum or format validation on a legal entity identifier (corporate number, LEI, VAT) and record the result.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifierType: ActionParam.PrimitiveType<'string'>;

    readonly identifierValue: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly relatedEntityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationId: ActionParam.PrimitiveType<'string'>;

    readonly validationMethod?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run checksum or format validation on a legal entity identifier (corporate number, LEI, VAT) and record the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateIdentifier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateIdentifier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run checksum or format validation on a legal entity identifier (corporate number, LEI, VAT) and record the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} identifierType
 * @param {ActionParam.PrimitiveType<"string">} identifierValue
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [relatedEntityId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validationId
 * @param {ActionParam.PrimitiveType<"string">} [validationMethod]
 */
export interface validateIdentifier extends ActionDefinition<validateIdentifier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateIdentifier';
    description: 'Run checksum or format validation on a legal entity identifier (corporate number, LEI, VAT) and record the result.';
    displayName: 'Validate Identifier';
    modifiedEntities: {
      IdentifierValidation: {
        created: true;
        modified: false;
      };
    };
    parameters: validateIdentifier.ParamsDefinition;
    rid: 'ri.action.validate-identifier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-identifier';

    signatures: validateIdentifier.Signatures;
  };
  apiName: 'validateIdentifier';
  type: 'action';
  unsanitizedApiName: 'validate-identifier';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateIdentifier: validateIdentifier = {
  apiName: 'validateIdentifier',
  type: 'action',
  unsanitizedApiName: 'validate-identifier',
  osdkMetadata: $osdkMetadata,
};
