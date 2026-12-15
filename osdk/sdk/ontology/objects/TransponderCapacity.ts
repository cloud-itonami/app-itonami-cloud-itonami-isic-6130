import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceSubscription } from './ServiceSubscription.js';
import type { ItuCoordinationRecord } from './ItuCoordinationRecord.js';
import type { SatelliteOperatingLicense } from './SatelliteOperatingLicense.js';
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

export namespace TransponderCapacity {
  export type PropertyKeys =
    | 'allocatedCapacityKbps'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'frequencyBand'
    | 'governanceStatus'
    | 'orbitalSlot'
    | 'totalCapacityKbps'
    | 'transponderId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coordinationRecords: ItuCoordinationRecord.ObjectSet;
    readonly governingLicense: $SingleLinkAccessor<SatelliteOperatingLicense>;
    readonly subscription: $SingleLinkAccessor<ServiceSubscription>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocatedCapacityKbps'
     */
    readonly allocatedCapacityKbps: $PropType['integer'] | undefined;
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
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrequencyBand'
     */
    readonly frequencyBand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrbitalSlot'
     */
    readonly orbitalSlot: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCapacityKbps'
     */
    readonly totalCapacityKbps: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransponderId'
     */
    readonly transponderId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TransponderCapacity, TransponderCapacity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransponderCapacity.Props = keyof TransponderCapacity.Props,
  > = $Osdk.Instance<TransponderCapacity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TransponderCapacity.Props = keyof TransponderCapacity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TransponderCapacity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TransponderCapacity';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TransponderCapacity.ObjectSet;
    props: TransponderCapacity.Props;
    linksType: TransponderCapacity.Links;
    strictProps: TransponderCapacity.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TransponderCapacity';
    description: 'A transponder or beam capacity slot allocated to subscribers, tracked against orbital-slot and frequency coordination constraints.';
    displayName: 'Transponder Capacity';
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
      coordinationRecords: $ObjectMetadata.Link<ItuCoordinationRecord, true>;
      governingLicense: $ObjectMetadata.Link<SatelliteOperatingLicense, false>;
      subscription: $ObjectMetadata.Link<ServiceSubscription, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocatedCapacityKbps'
       */
      allocatedCapacityKbps: $PropertyDef<'integer', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrequencyBand'
       */
      frequencyBand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrbitalSlot'
       */
      orbitalSlot: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCapacityKbps'
       */
      totalCapacityKbps: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransponderId'
       */
      transponderId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TransponderCapacity';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TransponderCapacity = {
  type: 'object',
  apiName: 'TransponderCapacity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TransponderCapacity',
  },
} satisfies TransponderCapacity & { internalDoNotUseMetadata: { rid: string } } as TransponderCapacity;
