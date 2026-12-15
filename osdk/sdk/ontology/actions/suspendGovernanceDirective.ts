import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendGovernanceDirective {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    directiveCategory: {
      displayName: 'DirectiveCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    directiveId: {
      displayName: 'DirectiveId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    directiveName: {
      displayName: 'DirectiveName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementLevel: {
      displayName: 'EnforcementLevel';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Sets isActive to false on a GovernanceDirective, halting enforcement of the associated compliance rule pending governor review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly directiveCategory: ActionParam.PrimitiveType<'string'>;

    readonly directiveId: ActionParam.PrimitiveType<'string'>;

    readonly directiveName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementLevel: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a GovernanceDirective, halting enforcement of the associated compliance rule pending governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendGovernanceDirective.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendGovernanceDirective.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a GovernanceDirective, halting enforcement of the associated compliance rule pending governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} directiveCategory
 * @param {ActionParam.PrimitiveType<"string">} directiveId
 * @param {ActionParam.PrimitiveType<"string">} directiveName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enforcementLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendGovernanceDirective extends ActionDefinition<suspendGovernanceDirective.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendGovernanceDirective';
    description: 'Sets isActive to false on a GovernanceDirective, halting enforcement of the associated compliance rule pending governor review.';
    displayName: 'Suspend Governance Directive';
    modifiedEntities: {
      GovernanceDirective: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendGovernanceDirective.ParamsDefinition;
    rid: 'ri.action.suspend-governance-directive';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-governance-directive';

    signatures: suspendGovernanceDirective.Signatures;
  };
  apiName: 'suspendGovernanceDirective';
  type: 'action';
  unsanitizedApiName: 'suspend-governance-directive';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendGovernanceDirective: suspendGovernanceDirective = {
  apiName: 'suspendGovernanceDirective',
  type: 'action',
  unsanitizedApiName: 'suspend-governance-directive',
  osdkMetadata: $osdkMetadata,
};
