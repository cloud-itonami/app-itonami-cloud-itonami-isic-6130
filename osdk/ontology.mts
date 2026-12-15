import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6130 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSubscriberTerminal = defineObject({
  apiName: "SubscriberTerminal",
  displayName: "Subscriber Terminal",
  pluralDisplayName: "Subscriber Terminals",
  description: "A VSAT or satellite-phone terminal device provisioned to a subscriber under the operator's satellite operating license.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terminalSerial: str(),
    subscriberName: str(),
    identityVerified: bool(),
    provisionedAt: ts(),
    beamCapacityKbps: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransponderCapacity = defineObject({
  apiName: "TransponderCapacity",
  displayName: "Transponder Capacity",
  pluralDisplayName: "Transponder Capacitys",
  description: "A transponder or beam capacity slot allocated to subscribers, tracked against orbital-slot and frequency coordination constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transponderId: str(),
    totalCapacityKbps: int(),
    allocatedCapacityKbps: int(),
    orbitalSlot: str(),
    frequencyBand: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItuCoordinationRecord = defineObject({
  apiName: "ItuCoordinationRecord",
  displayName: "ITU Coordination Record",
  pluralDisplayName: "ITU Coordination Records",
  description: "A record tracking ITU frequency and orbital-slot coordination filings, disputes, and resolutions for the operator's satellite network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ituFilingNumber: str(),
    coordinationStatus: str(),
    disputeOpen: bool(),
    filedAt: ts(),
    resolutionDeadline: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceSubscription = defineObject({
  apiName: "ServiceSubscription",
  displayName: "Service Subscription",
  pluralDisplayName: "Service Subscriptions",
  description: "A subscription agreement linking a subscriber terminal to allocated transponder capacity under the operator's service terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subscriptionTier: str(),
    monthlyFeeUsd: dbl(),
    serviceActive: bool(),
    startedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSatelliteOperatingLicense = defineObject({
  apiName: "SatelliteOperatingLicense",
  displayName: "Satellite Operating License",
  pluralDisplayName: "Satellite Operating Licenses",
  description: "The regulatory license authorizing the operator to provide satellite telecommunications services under national and ITU frameworks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    licenseActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceSuspension = defineObject({
  apiName: "ServiceSuspension",
  displayName: "Service Suspension",
  pluralDisplayName: "Service Suspensions",
  description: "A record of service suspension events triggered by regulatory, technical, or contractual conditions affecting subscriber connectivity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suspensionReason: str(),
    initiatedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    affectedTerminals: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubscriberHasTerminal = defineLink({
  apiName: "subscriberHasTerminal",
  one: {
    object: objSubscriberTerminal,
    metadata: {
      apiName: "serviceSubscriptions",
      displayName: "serviceSubscriptions",
      pluralDisplayName: "serviceSubscriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSubscription,
    metadata: {
      apiName: "subscriberTerminal",
      displayName: "subscriberTerminal",
      pluralDisplayName: "subscriberTerminal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubscriptionUsesCapacity = defineLink({
  apiName: "subscriptionUsesCapacity",
  one: {
    object: objServiceSubscription,
    metadata: {
      apiName: "capacityAllocations",
      displayName: "capacityAllocations",
      pluralDisplayName: "capacityAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransponderCapacity,
    metadata: {
      apiName: "subscription",
      displayName: "subscription",
      pluralDisplayName: "subscription",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapacityRequiresCoordination = defineLink({
  apiName: "capacityRequiresCoordination",
  one: {
    object: objTransponderCapacity,
    metadata: {
      apiName: "coordinationRecords",
      displayName: "coordinationRecords",
      pluralDisplayName: "coordinationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItuCoordinationRecord,
    metadata: {
      apiName: "capacity",
      displayName: "capacity",
      pluralDisplayName: "capacity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLicenseGovernsOperations = defineLink({
  apiName: "licenseGovernsOperations",
  one: {
    object: objSatelliteOperatingLicense,
    metadata: {
      apiName: "governedCapacities",
      displayName: "governedCapacities",
      pluralDisplayName: "governedCapacities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransponderCapacity,
    metadata: {
      apiName: "governingLicense",
      displayName: "governingLicense",
      pluralDisplayName: "governingLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuspensionAffectsSubscription = defineLink({
  apiName: "suspensionAffectsSubscription",
  one: {
    object: objServiceSuspension,
    metadata: {
      apiName: "affectedSubscriptions",
      displayName: "affectedSubscriptions",
      pluralDisplayName: "affectedSubscriptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSubscription,
    metadata: {
      apiName: "suspension",
      displayName: "suspension",
      pluralDisplayName: "suspension",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProvisionSubscriberTerminal = defineCreateObjectAction({
  objectType: objSubscriberTerminal,
  apiName: "provision-subscriber-terminal",
  displayName: "Provision Subscriber Terminal",
  description: "Create and provision a new subscriber terminal record, verifying subscriber identity and assigning initial beam capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    terminalSerial: reqStr(),
    subscriberName: reqStr(),
    identityVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateTransponderCapacity = defineCreateObjectAction({
  objectType: objTransponderCapacity,
  apiName: "allocate-transponder-capacity",
  displayName: "Allocate Transponder Capacity",
  description: "Allocate additional transponder or beam capacity to a subscriber, checking against orbital-slot and frequency coordination constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transponderId: reqStr(),
    totalCapacityKbps: reqInt(),
    allocatedCapacityKbps: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileItuCoordination = defineCreateObjectAction({
  objectType: objItuCoordinationRecord,
  apiName: "file-itu-coordination",
  displayName: "File ITU Coordination",
  description: "Submit a new ITU frequency or orbital-slot coordination filing for the operator's satellite network.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ituFilingNumber: reqStr(),
    coordinationStatus: reqStr(),
    disputeOpen: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendSubscriberService = defineCreateObjectAction({
  objectType: objServiceSubscription,
  apiName: "suspend-subscriber-service",
  displayName: "Suspend Subscriber Service",
  description: "Initiate a service suspension for a subscriber due to regulatory, technical, or contractual conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subscriptionTier: reqStr(),
    monthlyFeeUsd: reqDbl(),
    serviceActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveServiceSuspension = defineCreateObjectAction({
  objectType: objServiceSuspension,
  apiName: "resolve-service-suspension",
  displayName: "Resolve Service Suspension",
  description: "Mark a service suspension as resolved and restore subscriber connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suspensionReason: reqStr(),
    initiatedAt: reqTs(),
    resolvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewSatelliteLicense = defineCreateObjectAction({
  objectType: objSatelliteOperatingLicense,
  apiName: "renew-satellite-license",
  displayName: "Renew Satellite Operating License",
  description: "Renew the satellite operating license before expiration, updating validity dates and confirming regulatory compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
