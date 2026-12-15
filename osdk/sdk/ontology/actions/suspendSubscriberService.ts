import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendSubscriberService {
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
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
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
    monthlyFeeUsd: {
      displayName: 'MonthlyFeeUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    serviceActive: {
      displayName: 'ServiceActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subscriptionTier: {
      displayName: 'SubscriptionTier';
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
   * Initiate a service suspension for a subscriber due to regulatory, technical, or contractual conditions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly monthlyFeeUsd: ActionParam.PrimitiveType<'double'>;

    readonly serviceActive: ActionParam.PrimitiveType<'boolean'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subscriptionTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a service suspension for a subscriber due to regulatory, technical, or contractual conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendSubscriberService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendSubscriberService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a service suspension for a subscriber due to regulatory, technical, or contractual conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} monthlyFeeUsd
 * @param {ActionParam.PrimitiveType<"boolean">} serviceActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} subscriptionTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendSubscriberService extends ActionDefinition<suspendSubscriberService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendSubscriberService';
    description: 'Initiate a service suspension for a subscriber due to regulatory, technical, or contractual conditions.';
    displayName: 'Suspend Subscriber Service';
    modifiedEntities: {
      ServiceSubscription: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendSubscriberService.ParamsDefinition;
    rid: 'ri.action.suspend-subscriber-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-subscriber-service';

    signatures: suspendSubscriberService.Signatures;
  };
  apiName: 'suspendSubscriberService';
  type: 'action';
  unsanitizedApiName: 'suspend-subscriber-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendSubscriberService: suspendSubscriberService = {
  apiName: 'suspendSubscriberService',
  type: 'action',
  unsanitizedApiName: 'suspend-subscriber-service',
  osdkMetadata: $osdkMetadata,
};
