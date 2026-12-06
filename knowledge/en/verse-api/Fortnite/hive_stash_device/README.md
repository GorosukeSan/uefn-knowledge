# hive_stash_device

> Summary: A strange organic object that may have something or someone inside of it.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A strange organic object that may have something or someone inside of it.
hive_stash_device<public> := class<concrete><final>(creative_device_base, enableable, healthful):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OpenEvent` | `OpenEvent<public>:listenable(?agent) = external {}` | Triggers whenever the hive stash is opened, returning the instigating `agent` if applicable. |
| `RescueEvent` | `RescueEvent<public>:listenable(agent) = external {}` | Triggers whenever an `agent` is rescued, either by the hive stash opening with a linked spawner, or by calling `RescueAgent` while the hive stash is closed. * R |
| `RescueAnimationEndEvent` | `RescueAnimationEndEvent<public>:listenable(agent) = external {}` | Triggers when the rescue animation ends. * Returns the rescued `agent`. |
| `ShouldKeepLinkOnReset` | `var ShouldKeepLinkOnReset<public>:logic = external {}` | Whether to keep or clear a spawner link when `Reset` is called. Links can always be cleared with `ClearSpawnerLink`. * `true` by default. |
| `ShouldPlayRescuedAnimation` | `var ShouldPlayRescuedAnimation<public>:logic = external {}` | Whether an `agent` spawned from registered data or teleported by `FreeAgent` plays a short animation to get them off the hive stash. * The animation may not wor |
| `CanBeDamaged` | `var CanBeDamaged<public>:logic = external {}` | Whether the hive stash can be damaged. * `true` by default. |
| `CanDropItems` | `var CanDropItems<public>:logic = external {}` | Whether the hive stash drops items when opened. This can happen in addition to an `agent` being rescued. * `true` by default. |
| `InteractTextOverride` | `var InteractTextOverride<public>:message = external {}` | If set, this overrides the text shown when interacting while the hive stash is closed. |
| `HiveStashStyle` | `var HiveStashStyle<public>:hive_stash_style = external {}` | Determines what players can see inside the hive stash, as well as its interaction text. This does not affect what comes out of the hive stash when it opens. See |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the device, allowing players to interact with it. |
| [Disable](Disable.md) | Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by da |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
| [GetHealth](GetHealth.md) | Get the device's current health. |
| [SetHealth](SetHealth.md) | Set the device's current health. |
| [GetMaxHealth](GetMaxHealth.md) | Get the device's current maximum health. |
| [SetMaxHealth](SetMaxHealth.md) | Set the device's current maximum health. |
| [SetLinkedSpawnerFromAgent](SetLinkedSpawnerFromAgent.md) | If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This ov |
| [SetLinkedSpawner](SetLinkedSpawner.md) | Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists. * If the hive stash |
| [ClearSpawnerLink](ClearSpawnerLink.md) | Clear the link between the hive stash and a spawner device. |
| [HasLinkedSpawner](HasLinkedSpawner.md) | Succeeds if the device currently has a linked spawner, fails otherwise. |
| [Open](Open.md) | Open the hive stash. If a spawner is linked, trigger it and rescue the resulting `agent` from the hive stash. * When the |
| [IsOpen](IsOpen.md) | Succeeds if the hive stash is currently open, fails otherwise. |
| [RescueAgent](RescueAgent.md) | Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get o |
| [Reset](Reset.md) | Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `Ca |
