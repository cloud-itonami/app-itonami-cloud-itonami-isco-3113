import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InspectionLedgerEntry } from './InspectionLedgerEntry.js';
import type { SiteAccessLog } from './SiteAccessLog.js';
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

export namespace ElectricalSystemRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastInspectedAt'
    | 'maintenanceIntervalDays'
    | 'systemName'
    | 'updatedAt'
    | 'validationDigest'
    | 'voltageRating';

  export interface Links {
    readonly systemRecord: $SingleLinkAccessor<InspectionLedgerEntry>;
    readonly systemRecordRef5: $SingleLinkAccessor<SiteAccessLog>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectedAt'
     */
    readonly lastInspectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceIntervalDays'
     */
    readonly maintenanceIntervalDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SystemName'
     */
    readonly systemName: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VoltageRating'
     */
    readonly voltageRating: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ElectricalSystemRecord, ElectricalSystemRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectricalSystemRecord.Props = keyof ElectricalSystemRecord.Props,
  > = $Osdk.Instance<ElectricalSystemRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ElectricalSystemRecord.Props = keyof ElectricalSystemRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ElectricalSystemRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ElectricalSystemRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ElectricalSystemRecord.ObjectSet;
    props: ElectricalSystemRecord.Props;
    linksType: ElectricalSystemRecord.Links;
    strictProps: ElectricalSystemRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ElectricalSystemRecord';
    description: 'A persistent record of an electrical system under inspection, maintained by the inspection robot.';
    displayName: 'Electrical System Record';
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
      systemRecord: $ObjectMetadata.Link<InspectionLedgerEntry, false>;
      systemRecordRef5: $ObjectMetadata.Link<SiteAccessLog, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectedAt'
       */
      lastInspectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceIntervalDays'
       */
      maintenanceIntervalDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SystemName'
       */
      systemName: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VoltageRating'
       */
      voltageRating: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ElectricalSystemRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ElectricalSystemRecord = {
  type: 'object',
  apiName: 'ElectricalSystemRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ElectricalSystemRecord',
  },
} satisfies ElectricalSystemRecord & { internalDoNotUseMetadata: { rid: string } } as ElectricalSystemRecord;
