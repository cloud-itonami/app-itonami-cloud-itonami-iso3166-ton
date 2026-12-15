import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProcurementTender {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardDate: {
      displayName: 'AwardDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: true;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    evaluationMethod: {
      displayName: 'EvaluationMethod';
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
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
      multiplicity: false;
      nullable: false;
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
   * Opens a new procurement tender routed through the Public Finance Management Act 2002 s.44 framework, applying the Public Procurement Regulations 2015 evaluation criteria.
   */
  export interface Params {
    readonly awardDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly evaluationMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new procurement tender routed through the Public Finance Management Act 2002 s.44 framework, applying the Public Procurement Regulations 2015 evaluation criteria.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProcurementTender.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProcurementTender.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new procurement tender routed through the Public Finance Management Act 2002 s.44 framework, applying the Public Procurement Regulations 2015 evaluation criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [awardDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} [evaluationMethod]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProcurementTender extends ActionDefinition<initiateProcurementTender.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProcurementTender';
    description: 'Opens a new procurement tender routed through the Public Finance Management Act 2002 s.44 framework, applying the Public Procurement Regulations 2015 evaluation criteria.';
    displayName: 'Initiate Procurement Tender';
    modifiedEntities: {
      ProcurementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProcurementTender.ParamsDefinition;
    rid: 'ri.action.initiate-procurement-tender';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-procurement-tender';

    signatures: initiateProcurementTender.Signatures;
  };
  apiName: 'initiateProcurementTender';
  type: 'action';
  unsanitizedApiName: 'initiate-procurement-tender';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProcurementTender: initiateProcurementTender = {
  apiName: 'initiateProcurementTender',
  type: 'action',
  unsanitizedApiName: 'initiate-procurement-tender',
  osdkMetadata: $osdkMetadata,
};
