import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeInspectionLedger {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalId: {
      displayName: 'GovernorApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    technicianActorId: {
      displayName: 'TechnicianActorId';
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
   * Finalizes an inspection ledger entry with outcome and governor approval reference.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly technicianActorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes an inspection ledger entry with outcome and governor approval reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeInspectionLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeInspectionLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes an inspection ledger entry with outcome and governor approval reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"string">} technicianActorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeInspectionLedger extends ActionDefinition<closeInspectionLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeInspectionLedger';
    description: 'Finalizes an inspection ledger entry with outcome and governor approval reference.';
    displayName: 'Close Inspection Ledger';
    modifiedEntities: {
      InspectionLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: closeInspectionLedger.ParamsDefinition;
    rid: 'ri.action.close-inspection-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-inspection-ledger';

    signatures: closeInspectionLedger.Signatures;
  };
  apiName: 'closeInspectionLedger';
  type: 'action';
  unsanitizedApiName: 'close-inspection-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeInspectionLedger: closeInspectionLedger = {
  apiName: 'closeInspectionLedger',
  type: 'action',
  unsanitizedApiName: 'close-inspection-ledger',
  osdkMetadata: $osdkMetadata,
};
