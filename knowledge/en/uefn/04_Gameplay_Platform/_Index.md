# 04 Gameplay and platform — index

Players joining and leaving, health and elimination, items, devices, NPCs, save data, in-island transactions, publishing and version migration. After a version update, start with [API migration when updating UEFN versions](ApiVersionMigration.md).

## Players and rounds
- [Player join and round-boundary lifecycle](PlayerJoinAndRoundLifecycle.md)
- [Cleanup when a player leaves or drops out midway](PlayerLeaveCleanup.md)
- [Managing player state tags and area membership](PlayerStateAndZoneMembership.md)
- [Using teams as places and isolation units](TeamsAsIsolationZones.md)
- [Entities and components a player has by default](PlayerStandardInfo.md)
- [Player teleport, rotation changes and stasis](TeleportAndStasis.md)
- [Elimination, respawn, spectating and end conditions](EliminationRespawnAndEndCondition.md)

## Health, movement and input
- [Health pipeline](HealthPipeline.md) (health_component, damage_event, modifiers)
- [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md)
- [Input and interaction devices and components](InputAndInteractionDevices.md)

## Items, props and physics
- [Granting items, inventory, class setup and equipment VFX](ItemsInventoryAndClassSetup.md)
- [Adding more weapon hotbar slots](InventorySlots.md)
- [Getting a player's hand position in Verse](HandPosition.md)
- [Retaining, holding and drop control for custom items](CustomItemRetentionAndDrop.md)
- [creative_prop assets, SpawnProp and swapping appearance](CreativePropAssetsAndSpawn.md)
- [Moving physics creative_props from Verse](PhysicsPropControl.md) (steering, teleporting, ground and collision detection)

## Devices
- [Referencing creative devices from Verse and managing placement](DeviceReferenceAndLookup.md)
- [Replacing devices with Scene Graph and Verse](DeviceReplacement.md)
- [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md) (values and _Override, write side effects)
- [Playback targets of sequence, audio and player-reference devices](SequenceAndAudioDevices.md)
- [Designing the accolades (XP) device](AccoladesDevice.md)
- [Notes on how classic devices behave](ClassicDeviceBehaviorNotes.md) (per device)
- [Event binding between devices and passing the instigator](DeviceEventBindingPatterns.md) (agent)
- [Creating text and voice chat channels from Verse](ChatChannels.md)
- [Can you publish it?](CameraDevicesForPublishing.md) (choosing between Scene Graph cameras and camera devices)

## NPCs and wildlife
- [NPC spawners and controlling NPCs](NpcSpawnerDevices.md)
- [AI NPCs and conversations](ConversationsAndPersonaNpc.md) (Conversations / persona_component)
- [Spawning wildlife from Verse](WildlifeEntities.md) (wildlife_template)

## Save data and transactions
- [Save data operations](SaveDataOperations.md) (when to read, write and restore)
- [In-island transactions](EntitlementsAndOffers.md) (entitlement / entitlement_offer)
- [Checking in-island purchases against the guidelines, and when localization blocks publishing](MonetizationGuidelineChecks.md)

## Island, world and files
- [Island settings, project settings and actual `@editable` values](IslandAndProjectSettings.md)
- [World Partition, data layers and spatial loading](WorldPartitionAndDataLayers.md) (check-in validation and "invisible / lingering" problems)
- [Uniqueness of .verse file names and exposing asset modules](VerseFileNamingAndAssetModules.md)
- [Validation errors at session start and save, and asset corruption](SessionValidationErrors.md)

## Testing, publishing and migration
- [Live-session verification and how to take logs](PlaytestVerificationAndLogging.md)
- [Separating debug features and pre-publish safeguards](DebugFeaturesAndPublishSafety.md)
- [A building system written only in Verse](ProceduralBuildingVoxelTemplate.md) (design of the Procedural Building template)
- [Choosing among template islands and Feature Examples, and the flashing rules](FeatureExamplesAndTemplates.md)
- [Publishing flow, Discover ranking and revenue](PublishDiscoverAndPayouts.md) (Creator Portal)
- [Specifications for publishing metadata, thumbnails and videos](PublishingMetadataAndThumbnails.md)
- [Creator Portal analytics screens and community posts](CreatorPortalAnalyticsAndCommunities.md)
- [Brand islands](BrandIslands.md) (islands built with brand assets): starting, switching and publishing
- [Running Sponsored Row campaigns](SponsoredRowCampaigns.md)
- [API migration when updating UEFN versions](ApiVersionMigration.md)
