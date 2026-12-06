# gameplay_controls_device

> Summary: Used to update the gameplay controls scheme based on current control mode.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to update the gameplay controls scheme based on current control mode.
gameplay_controls_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddTo](AddTo.md) | Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control. |
| [AddToAll](AddToAll.md) | Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control. |
| [RemoveFrom](RemoveFrom.md) | Removes the gameplay control from the `Agent`'s gameplay controls stack and pops from being the active control replacing |
| [RemoveFromAll](RemoveFromAll.md) | Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
