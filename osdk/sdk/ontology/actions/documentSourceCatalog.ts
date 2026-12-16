import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace documentSourceCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessUrl: {
      displayName: 'AccessUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    blockReason: {
      displayName: 'BlockReason';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogEntryId: {
      displayName: 'CatalogEntryId';
      multiplicity: false;
      nullable: false;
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
    isBlocked: {
      displayName: 'IsBlocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
    sourceName: {
      displayName: 'SourceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termsSummary: {
      displayName: 'TermsSummary';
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
  };

  /**
   * Create or update a catalog entry documenting a data source's terms, constraints, and collection feasibility.
   */
  export interface Params {
    readonly accessUrl: ActionParam.PrimitiveType<'string'>;

    readonly blockReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly termsSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a catalog entry documenting a data source's terms, constraints, and collection feasibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: documentSourceCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<documentSourceCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a catalog entry documenting a data source's terms, constraints, and collection feasibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessUrl
 * @param {ActionParam.PrimitiveType<"string">} [blockReason]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} catalogEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocked]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} [termsSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface documentSourceCatalog extends ActionDefinition<documentSourceCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'documentSourceCatalog';
    description: "Create or update a catalog entry documenting a data source's terms, constraints, and collection feasibility.";
    displayName: 'Document Source Catalog';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: documentSourceCatalog.ParamsDefinition;
    rid: 'ri.action.document-source-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'document-source-catalog';

    signatures: documentSourceCatalog.Signatures;
  };
  apiName: 'documentSourceCatalog';
  type: 'action';
  unsanitizedApiName: 'document-source-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const documentSourceCatalog: documentSourceCatalog = {
  apiName: 'documentSourceCatalog',
  type: 'action',
  unsanitizedApiName: 'document-source-catalog',
  osdkMetadata: $osdkMetadata,
};
