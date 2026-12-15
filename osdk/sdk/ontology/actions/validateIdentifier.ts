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
    validationRule: {
      displayName: 'ValidationRule';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Run a check-digit or MOD 97-10 validation on a legal entity identifier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifierType: ActionParam.PrimitiveType<'string'>;

    readonly identifierValue: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationId: ActionParam.PrimitiveType<'string'>;

    readonly validationRule?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a check-digit or MOD 97-10 validation on a legal entity identifier.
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
 * Run a check-digit or MOD 97-10 validation on a legal entity identifier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} identifierType
 * @param {ActionParam.PrimitiveType<"string">} identifierValue
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} validationId
 * @param {ActionParam.PrimitiveType<"string">} [validationRule]
 */
export interface validateIdentifier extends ActionDefinition<validateIdentifier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateIdentifier';
    description: 'Run a check-digit or MOD 97-10 validation on a legal entity identifier.';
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
