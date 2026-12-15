import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateTransponderCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedCapacityKbps: {
      displayName: 'AllocatedCapacityKbps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frequencyBand: {
      displayName: 'FrequencyBand';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orbitalSlot: {
      displayName: 'OrbitalSlot';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCapacityKbps: {
      displayName: 'TotalCapacityKbps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    transponderId: {
      displayName: 'TransponderId';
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
   * Allocate additional transponder or beam capacity to a subscriber, checking against orbital-slot and frequency coordination constraints.
   */
  export interface Params {
    readonly allocatedCapacityKbps: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frequencyBand?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orbitalSlot?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCapacityKbps: ActionParam.PrimitiveType<'integer'>;

    readonly transponderId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allocate additional transponder or beam capacity to a subscriber, checking against orbital-slot and frequency coordination constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateTransponderCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateTransponderCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allocate additional transponder or beam capacity to a subscriber, checking against orbital-slot and frequency coordination constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} allocatedCapacityKbps
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [frequencyBand]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [orbitalSlot]
 * @param {ActionParam.PrimitiveType<"integer">} totalCapacityKbps
 * @param {ActionParam.PrimitiveType<"string">} transponderId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateTransponderCapacity extends ActionDefinition<allocateTransponderCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateTransponderCapacity';
    description: 'Allocate additional transponder or beam capacity to a subscriber, checking against orbital-slot and frequency coordination constraints.';
    displayName: 'Allocate Transponder Capacity';
    modifiedEntities: {
      TransponderCapacity: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateTransponderCapacity.ParamsDefinition;
    rid: 'ri.action.allocate-transponder-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-transponder-capacity';

    signatures: allocateTransponderCapacity.Signatures;
  };
  apiName: 'allocateTransponderCapacity';
  type: 'action';
  unsanitizedApiName: 'allocate-transponder-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateTransponderCapacity: allocateTransponderCapacity = {
  apiName: 'allocateTransponderCapacity',
  type: 'action',
  unsanitizedApiName: 'allocate-transponder-capacity',
  osdkMetadata: $osdkMetadata,
};
