# hero_chest_device

> Summary: An indestructible chest that can be locked and unlocked.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# An indestructible chest that can be locked and unlocked.
hero_chest_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OpenEvent` | `OpenEvent<public>:listenable(?agent) = external {}` | Triggers whenever the chest is opened, returning the `agent` who opened it if applicable. |
| `ChestRank` | `var ChestRank<public>:hero_chest_rank = external {}` | Determines the hologram that appears above the chest, as well as the loot the chest contains. * From low to high, the ranks are C, B, A, and S. |
| `ShowHologram` | `var ShowHologram<public>:logic = external {}` | Whether to show the rank hologram while the chest is closed. |
| `LockedLabel` | `var LockedLabel<public>:message = external {}` | Main text shown when interacting while the chest is locked. * The default is 'Rank X Chest' where X is the value of *Rank*. |
| `LockedSublabel` | `var LockedSublabel<public>:message = external {}` | Additional text shown when interacting while the chest is locked. * By default, this says 'Unable to open'. |
| `LockedDescription` | `var LockedDescription<public>:message = external {}` | Descriptive text shown when interacting while the chest is locked. * By default, this says 'You cannot open this right now.'. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the device, allowing interaction. |
| [Disable](Disable.md) | Disable the device. While disabled, the chest can't be interacted with. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
| [Open](Open.md) | Open the chest. |
| [IsOpen](IsOpen.md) | Succeeds if the chest is currently open, fails if it's closed. |
| [LockForAll](LockForAll.md) | Lock the chest for everyone, and set this chest's default state to Locked. |
| [UnlockForAll](UnlockForAll.md) | Unlock the chest for everyone, and set this chest's default state to Unlocked. |
| [IsLockedForAll](IsLockedForAll.md) | Succeeds if the chest's default locked state is Locked. * The default locked state is initialized by the *Start Locked* |
| [Lock](Lock.md) | Lock the chest for `Agent`. Has no effect if the chest is open. |
| [Unlock](Unlock.md) | Unlock the chest for `Agent`. Has no effect if the chest is open. |
| [IsLocked](IsLocked.md) | Succeeds if the chest is locked for `Agent`. |
| [Reset](Reset.md) | Close the chest, refresh its loot, and set the chest to its default locked state for everyone. * The default locked stat |
| [GetRankAsString](GetRankAsString.md) | Returns the chest rank as a `string`. |
