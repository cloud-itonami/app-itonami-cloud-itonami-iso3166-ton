import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    businessLicenceExpiry: {
      displayName: 'BusinessLicenceExpiry';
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
      nullable: false;
      type: 'string';
    };
    entityType: {
      displayName: 'EntityType';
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
    foreignInvestmentFlag: {
      displayName: 'ForeignInvestmentFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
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
   * Creates a new RegisteredEntity record in the MCCTIL integrated online registry, validating against Companies Act 1995 and Business Licences Act 2002 requirements.
   */
  export interface Params {
    readonly businessLicenceExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityType?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foreignInvestmentFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new RegisteredEntity record in the MCCTIL integrated online registry, validating against Companies Act 1995 and Business Licences Act 2002 requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new RegisteredEntity record in the MCCTIL integrated online registry, validating against Companies Act 1995 and Business Licences Act 2002 requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [businessLicenceExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [entityType]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [foreignInvestmentFlag]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewEntity extends ActionDefinition<registerNewEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewEntity';
    description: 'Creates a new RegisteredEntity record in the MCCTIL integrated online registry, validating against Companies Act 1995 and Business Licences Act 2002 requirements.';
    displayName: 'Register New Entity';
    modifiedEntities: {
      RegisteredEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewEntity.ParamsDefinition;
    rid: 'ri.action.register-new-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-entity';

    signatures: registerNewEntity.Signatures;
  };
  apiName: 'registerNewEntity';
  type: 'action';
  unsanitizedApiName: 'register-new-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewEntity: registerNewEntity = {
  apiName: 'registerNewEntity',
  type: 'action',
  unsanitizedApiName: 'register-new-entity',
  osdkMetadata: $osdkMetadata,
};
