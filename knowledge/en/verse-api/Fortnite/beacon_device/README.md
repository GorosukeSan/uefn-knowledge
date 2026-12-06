# beacon_device

> Summary: Used to show an in world visual effect and/or a HUD marker at the desired location.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to show an in world visual effect and/or a HUD marker at the desired location.
beacon_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [AddToShowList](AddToShowList.md) | Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained s |
| [RemoveFromShowList](RemoveFromShowList.md) | Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility |
| [RemoveAllFromShowList](RemoveAllFromShowList.md) | Removes all `agent`s from the show list. `Agent`s will still see the Beacon if they meet the Team Visibility check. |
