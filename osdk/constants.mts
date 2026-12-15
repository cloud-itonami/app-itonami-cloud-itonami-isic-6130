export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6130" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-613-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.satellitenetworkoperator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6130" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Satellite Telecommunications Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a licensed satellite network operator managing subscriber terminal provisioning, transponder capacity allocation, ITU coordination, and service lifecycle under ISIC Rev.5 6130." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/satellite-network-operator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubscriberTerminal": "entityId",
  "TransponderCapacity": "entityId",
  "ItuCoordinationRecord": "entityId",
  "ServiceSubscription": "entityId",
  "SatelliteOperatingLicense": "entityId",
  "ServiceSuspension": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-subscriber-terminal": {
    "objectType": "SubscriberTerminal",
    "primaryKey": "entityId"
  },
  "allocate-transponder-capacity": {
    "objectType": "TransponderCapacity",
    "primaryKey": "entityId"
  },
  "file-itu-coordination": {
    "objectType": "ItuCoordinationRecord",
    "primaryKey": "entityId"
  },
  "suspend-subscriber-service": {
    "objectType": "ServiceSubscription",
    "primaryKey": "entityId"
  },
  "resolve-service-suspension": {
    "objectType": "ServiceSuspension",
    "primaryKey": "entityId"
  },
  "renew-satellite-license": {
    "objectType": "SatelliteOperatingLicense",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
