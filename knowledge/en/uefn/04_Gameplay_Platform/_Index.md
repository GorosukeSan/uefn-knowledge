# 04 Gameplay and platform — index

Players joining and leaving, health and elimination, items, devices, NPCs, save data, in-island transactions, publishing and version migration. After a version update, start with [ApiVersionMigration](ApiVersionMigration.md).

## Players and rounds
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md) — Player join and round-boundary lifecycle
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md) — Cleanup when a player leaves or drops out midway
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md) — Managing player state tags and area membership
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md) — Using teams as places and isolation units
- [TeleportAndStasis](TeleportAndStasis.md) — Player teleport, rotation changes and stasis
- [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md) — Elimination, respawn, spectating and end conditions

## Health, movement and input
- [HealthPipeline](HealthPipeline.md) — Health pipeline (health_component, damage_event, modifiers)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md) — Workarounds for flying, jump limits and smooth character movement
- [InputAndInteractionDevices](InputAndInteractionDevices.md) — Input and interaction devices and components

## Items, props and physics
- [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md) — Granting items, inventory, class setup and equipment VFX
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md) — Retaining, holding and drop control for custom items
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md) — creative_prop assets, SpawnProp and swapping appearance
- [PhysicsPropControl](PhysicsPropControl.md) — Moving physics creative_props from Verse (steering, teleporting, ground and collision detection)

## Devices
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md) — Referencing creative devices from Verse and managing placement
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) — Classic device and class designer settings (values and _Override, write side effects)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md) — Playback targets of sequence, audio and player-reference devices
- [AccoladesDevice](AccoladesDevice.md) — Designing the accolades (XP) device
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md) — Can you publish it? (choosing between Scene Graph cameras and camera devices)

## NPCs and wildlife
- [NpcSpawnerDevices](NpcSpawnerDevices.md) — NPC spawners and controlling NPCs
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md) — AI NPCs and conversations (Conversations / persona_component)
- [WildlifeEntities](WildlifeEntities.md) — Spawning wildlife from Verse (wildlife_template)

## Save data and transactions
- [SaveDataOperations](SaveDataOperations.md) — Save data operations (when to read, write and restore)
- [EntitlementsAndOffers](EntitlementsAndOffers.md) — In-island transactions (entitlement / entitlement_offer)
- [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md) — Checking in-island purchases against the guidelines, and when localization blocks publishing

## Island, world and files
- [IslandAndProjectSettings](IslandAndProjectSettings.md) — Island settings, project settings and actual `@editable` values
- [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md) — World Partition, data layers and spatial loading (check-in validation and "invisible / lingering" problems)
- [VerseFileNamingAndAssetModules](VerseFileNamingAndAssetModules.md) — Uniqueness of .verse file names and exposing asset modules
- [SessionValidationErrors](SessionValidationErrors.md) — Validation errors at session start and save, and asset corruption

## Testing, publishing and migration
- [PlaytestVerificationAndLogging](PlaytestVerificationAndLogging.md) — Live-session verification and how to take logs
- [DebugFeaturesAndPublishSafety](DebugFeaturesAndPublishSafety.md) — Separating debug features and pre-publish safeguards
- [ShowcaseBuildFromExistingIsland](ShowcaseBuildFromExistingIsland.md) — Making a separate version from an existing island
- [ApiVersionMigration](ApiVersionMigration.md) — API migration when updating UEFN versions
