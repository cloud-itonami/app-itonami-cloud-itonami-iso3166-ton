import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace StatutoryInstrument {
  export type PropertyKeys =
    | 'amendmentDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactmentDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentId'
    | 'instrumentName'
    | 'instrumentType'
    | 'issuingAuthority'
    | 'phaseId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly compliancePhase: $SingleLinkAccessor<CompliancePhase>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AmendmentDate'
     */
    readonly amendmentDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'EnactmentDate'
     */
    readonly enactmentDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'InstrumentId'
     */
    readonly instrumentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InstrumentName'
     */
    readonly instrumentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstrumentType'
     */
    readonly instrumentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatutoryInstrument, StatutoryInstrument.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryInstrument.Props = keyof StatutoryInstrument.Props,
  > = $Osdk.Instance<StatutoryInstrument, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatutoryInstrument.Props = keyof StatutoryInstrument.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatutoryInstrument extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatutoryInstrument';
  primaryKeyApiName: 'instrumentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatutoryInstrument.ObjectSet;
    props: StatutoryInstrument.Props;
    linksType: StatutoryInstrument.Links;
    strictProps: StatutoryInstrument.StrictProps;
    requiredProps: 'instrumentId';
    apiName: 'StatutoryInstrument';
    description: 'A legislative or regulatory instrument cited in the compliance framework, managed via the statute/facts.cljk module.';
    displayName: 'Statutory Instrument';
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
      compliancePhase: $ObjectMetadata.Link<CompliancePhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'instrumentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AmendmentDate'
       */
      amendmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EnactmentDate'
       */
      enactmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'InstrumentId'
       */
      instrumentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentName'
       */
      instrumentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstrumentType'
       */
      instrumentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatutoryInstrument';
    status: 'ACTIVE';
    titleProperty: 'instrumentId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatutoryInstrument = {
  type: 'object',
  apiName: 'StatutoryInstrument',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'instrumentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatutoryInstrument',
  },
} satisfies StatutoryInstrument & { internalDoNotUseMetadata: { rid: string } } as StatutoryInstrument;
