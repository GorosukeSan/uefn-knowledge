# barrier_device

> Summary: Creates an impenetrable zone that can block `agent` movement and weapon fire.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Creates an impenetrable zone that can block `agent` movement and weapon fire.
barrier_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddToIgnoreList](AddToIgnoreList.md) | Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to |
| [RemoveFromIgnoreList](RemoveFromIgnoreList.md) | Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or |
| [RemoveAllFromIgnoreList](RemoveAllFromIgnoreList.md) | Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignore |
