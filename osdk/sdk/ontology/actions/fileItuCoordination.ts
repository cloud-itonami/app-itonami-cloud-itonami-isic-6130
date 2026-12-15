import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileItuCoordination {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coordinationStatus: {
      displayName: 'CoordinationStatus';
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
    disputeOpen: {
      displayName: 'DisputeOpen';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    filedAt: {
      displayName: 'FiledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ituFilingNumber: {
      displayName: 'ItuFilingNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolutionDeadline: {
      displayName: 'ResolutionDeadline';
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
   * Submit a new ITU frequency or orbital-slot coordination filing for the operator's satellite network.
   */
  export interface Params {
    readonly coordinationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeOpen: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ituFilingNumber: ActionParam.PrimitiveType<'string'>;

    readonly resolutionDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new ITU frequency or orbital-slot coordination filing for the operator's satellite network.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileItuCoordination.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileItuCoordination.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new ITU frequency or orbital-slot coordination filing for the operator's satellite network.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} coordinationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} disputeOpen
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ituFilingNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileItuCoordination extends ActionDefinition<fileItuCoordination.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileItuCoordination';
    description: "Submit a new ITU frequency or orbital-slot coordination filing for the operator's satellite network.";
    displayName: 'File ITU Coordination';
    modifiedEntities: {
      ItuCoordinationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileItuCoordination.ParamsDefinition;
    rid: 'ri.action.file-itu-coordination';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-itu-coordination';

    signatures: fileItuCoordination.Signatures;
  };
  apiName: 'fileItuCoordination';
  type: 'action';
  unsanitizedApiName: 'file-itu-coordination';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileItuCoordination: fileItuCoordination = {
  apiName: 'fileItuCoordination',
  type: 'action',
  unsanitizedApiName: 'file-itu-coordination',
  osdkMetadata: $osdkMetadata,
};
