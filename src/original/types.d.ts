declare namespace mod {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    export type Any = any;

    export type SoldierKits = Any;

    const AreaTriggerSymbol: unique symbol;
    export type AreaTrigger = { _opaque: typeof AreaTriggerSymbol };

    const ArraySymbol: unique symbol;
    export type Array = { _opaque: typeof ArraySymbol };

    const BlockingSphereSymbol: unique symbol;
    export type BlockingSphere = { _opaque: typeof BlockingSphereSymbol };

    const BombSymbol: unique symbol;
    export type Bomb = { _opaque: typeof BombSymbol };

    const CapturePointSymbol: unique symbol;
    export type CapturePoint = { _opaque: typeof CapturePointSymbol };

    const DamageTypeSymbol: unique symbol;
    export type DamageType = { _opaque: typeof DamageTypeSymbol };

    const DamageVolumeSymbol: unique symbol;

    export type DamageVolume = { _opaque: typeof DamageVolumeSymbol };

    const DeathTypeSymbol: unique symbol;
    export type DeathType = { _opaque: typeof DeathTypeSymbol };

    const EmplacementSpawnerSymbol: unique symbol;
    export type EmplacementSpawner = { _opaque: typeof EmplacementSpawnerSymbol };

    const FixedCameraSymbol: unique symbol;
    export type FixedCamera = { _opaque: typeof FixedCameraSymbol };

    const GameEventNotificationDataSymbol: unique symbol;
    export type GameEventNotificationData = { _opaque: typeof GameEventNotificationDataSymbol };

    const HQSymbol: unique symbol;
    export type HQ = { _opaque: typeof HQSymbol };

    const InteractPointSymbol: unique symbol;
    export type InteractPoint = { _opaque: typeof InteractPointSymbol };

    const LootSpawnerSymbol: unique symbol;
    export type LootSpawner = { _opaque: typeof LootSpawnerSymbol };

    const MCOMSymbol: unique symbol;
    export type MCOM = { _opaque: typeof MCOMSymbol };

    const MapSpecificFeatureSymbol: unique symbol;
    export type MapSpecificFeature = { _opaque: typeof MapSpecificFeatureSymbol };

    const MessageSymbol: unique symbol;
    export type Message = { _opaque: typeof MessageSymbol };

    const PlayerSymbol: unique symbol;
    export type Player = { _opaque: typeof PlayerSymbol };

    const PortalEnumSymbol: unique symbol;
    export type PortalEnum = { _opaque: typeof PortalEnumSymbol };

    const RaycastFilterSymbol: unique symbol;

    export type RaycastFilter = { _opaque: typeof RaycastFilterSymbol };

    const RingOfFireSymbol: unique symbol;
    export type RingOfFire = { _opaque: typeof RingOfFireSymbol };

    const SFXSymbol: unique symbol;
    export type SFX = { _opaque: typeof SFXSymbol };

    const SectorSymbol: unique symbol;
    export type Sector = { _opaque: typeof SectorSymbol };

    const SpatialObjectSymbol: unique symbol;
    export type SpatialObject = { _opaque: typeof SpatialObjectSymbol };

    const SpawnPointSymbol: unique symbol;
    export type SpawnPoint = { _opaque: typeof SpawnPointSymbol };

    const SpawnerSymbol: unique symbol;
    export type Spawner = { _opaque: typeof SpawnerSymbol };

    const SquadSymbol: unique symbol;
    export type Squad = { _opaque: typeof SquadSymbol };

    const TeamSymbol: unique symbol;
    export type Team = { _opaque: typeof TeamSymbol };

    const TransformSymbol: unique symbol;
    export type Transform = { _opaque: typeof TransformSymbol };

    const UIWidgetSymbol: unique symbol;
    export type UIWidget = { _opaque: typeof UIWidgetSymbol };

    const VFXSymbol: unique symbol;
    export type VFX = { _opaque: typeof VFXSymbol };

    const VL7CloudSymbol: unique symbol;
    export type VL7Cloud = { _opaque: typeof VL7CloudSymbol };

    const VOSymbol: unique symbol;
    export type VO = { _opaque: typeof VOSymbol };

    const VariableSymbol: unique symbol;
    export type Variable = { _opaque: typeof VariableSymbol };

    const VectorSymbol: unique symbol;
    export type Vector = { _opaque: typeof VectorSymbol };

    const VehicleSymbol: unique symbol;
    export type Vehicle = { _opaque: typeof VehicleSymbol };

    const VehicleSpawnerSymbol: unique symbol;
    export type VehicleSpawner = { _opaque: typeof VehicleSpawnerSymbol };

    const WaterSymbol: unique symbol;
    export type Water = { _opaque: typeof WaterSymbol };

    const WaypointPathSymbol: unique symbol;
    export type WaypointPath = { _opaque: typeof WaypointPathSymbol };

    const WeaponPackageSymbol: unique symbol;
    export type WeaponPackage = { _opaque: typeof WeaponPackageSymbol };

    const WeaponUnlockSymbol: unique symbol;
    export type WeaponUnlock = { _opaque: typeof WeaponUnlockSymbol };

    const WorldIconSymbol: unique symbol;
    export type WorldIcon = { _opaque: typeof WorldIconSymbol };

    //------------------------
    export type Object =
        | AreaTrigger
        | BlockingSphere
        | Bomb
        | CapturePoint
        | DamageVolume
        | EmplacementSpawner
        | FixedCamera
        | HQ
        | InteractPoint
        | LootSpawner
        | MapSpecificFeature
        | MCOM
        | Player
        | RingOfFire
        | Sector
        | SFX
        | SpatialObject
        | Spawner
        | SpawnPoint
        | Team
        | Vehicle
        | VehicleSpawner
        | VFX
        | VL7Cloud
        | VO
        | Water
        | WaypointPath
        | WorldIcon;
}
