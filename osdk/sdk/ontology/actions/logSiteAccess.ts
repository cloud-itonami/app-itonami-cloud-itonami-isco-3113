import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSiteAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessedAt: {
      displayName: 'AccessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    accessLevel: {
      displayName: 'AccessLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    exitedAt: {
      displayName: 'ExitedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Logs robot or personnel entry into an electrical site, gated by safety-critical approval.
   */
  export interface Params {
    readonly accessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly accessLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs robot or personnel entry into an electrical site, gated by safety-critical approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSiteAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSiteAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs robot or personnel entry into an electrical site, gated by safety-critical approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accessedAt
 * @param {ActionParam.PrimitiveType<"string">} [accessLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} exitedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSiteAccess extends ActionDefinition<logSiteAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSiteAccess';
    description: 'Logs robot or personnel entry into an electrical site, gated by safety-critical approval.';
    displayName: 'Log Site Access';
    modifiedEntities: {
      SiteAccessLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logSiteAccess.ParamsDefinition;
    rid: 'ri.action.log-site-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-site-access';

    signatures: logSiteAccess.Signatures;
  };
  apiName: 'logSiteAccess';
  type: 'action';
  unsanitizedApiName: 'log-site-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSiteAccess: logSiteAccess = {
  apiName: 'logSiteAccess',
  type: 'action',
  unsanitizedApiName: 'log-site-access',
  osdkMetadata: $osdkMetadata,
};
