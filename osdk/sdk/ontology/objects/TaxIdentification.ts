import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegisteredEntity } from './RegisteredEntity.js';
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

export namespace TaxIdentification {
  export type PropertyKeys =
    | 'consumptionTaxRate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'filingStatus'
    | 'governanceStatus'
    | 'issuanceDate'
    | 'lastFilingDate'
    | 'tinId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registeredEntity: $SingleLinkAccessor<RegisteredEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsumptionTaxRate'
     */
    readonly consumptionTaxRate: $PropType['double'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FilingStatus'
     */
    readonly filingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuanceDate'
     */
    readonly issuanceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastFilingDate'
     */
    readonly lastFilingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TinId'
     */
    readonly tinId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<TaxIdentification, TaxIdentification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentification.Props = keyof TaxIdentification.Props,
  > = $Osdk.Instance<TaxIdentification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxIdentification.Props = keyof TaxIdentification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxIdentification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxIdentification';
  primaryKeyApiName: 'tinId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxIdentification.ObjectSet;
    props: TaxIdentification.Props;
    linksType: TaxIdentification.Links;
    strictProps: TaxIdentification.StrictProps;
    requiredProps: 'tinId';
    apiName: 'TaxIdentification';
    description: 'A Tax Identification Number (TIN) registration record managed by the Ministry of Revenue and Customs, linked to Consumption Tax Act 2003 obligations.';
    displayName: 'Tax Identification';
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
      registeredEntity: $ObjectMetadata.Link<RegisteredEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tinId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsumptionTaxRate'
       */
      consumptionTaxRate: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FilingStatus'
       */
      filingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuanceDate'
       */
      issuanceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastFilingDate'
       */
      lastFilingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TinId'
       */
      tinId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.TaxIdentification';
    status: 'ACTIVE';
    titleProperty: 'tinId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxIdentification = {
  type: 'object',
  apiName: 'TaxIdentification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tinId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxIdentification',
  },
} satisfies TaxIdentification & { internalDoNotUseMetadata: { rid: string } } as TaxIdentification;
