# prop_manipulator_device

> Summary: Used to manipulate the properties of one or more props in a specified area (e.g. Visibility/Destructibility).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to manipulate the properties of one or more props in a specified area (e.g. Visibility/Destructibility).
prop_manipulator_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DamagedEvent` | `DamagedEvent<public>:listenable(agent) = external {}` | Signaled when props affected by this device are damaged. Sends the `agent` that damaged the prop. |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(agent) = external {}` | Signaled when props affected by this device are destroyed. Sends the `agent` that destroyed the prop. |
| `HarvestingEvent` | `HarvestingEvent<public>:listenable(agent) = external {}` | Signaled when prop resource nodes affected by this device are harvested. Sends the `agent` that harvested resources from the prop. |
| `ResourceDepletionEvent` | `ResourceDepletionEvent<public>:listenable(agent) = external {}` | Signaled when prop resource nodes affected by this device are completely depleted of energy. Sends the `agent` that depleted the prop's energy. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ShowProps](ShowProps.md) | Shows all props affected by this device. |
| [HideProps](HideProps.md) | Hides all props affected by this device. |
| [ExhaustResources](ExhaustResources.md) | Empties the resources of all props affected by this device. |
| [RestockResources](RestockResources.md) | Restocks the resources of all props affected by this device. |
| [RestoreHealth](RestoreHealth.md) | Restores health of all props affected by this device. |
| [SetResourceOverridesActive](SetResourceOverridesActive.md) | Sets the *Override Resource* option to *Yes*. |
| [DisableResourceNodeOverrides](DisableResourceNodeOverrides.md) | Sets the *Override Resource* option to *No*. |
