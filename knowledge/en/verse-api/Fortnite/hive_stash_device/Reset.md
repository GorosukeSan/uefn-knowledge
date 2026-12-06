# hive_stash_device.Reset

> Summary: Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values. * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`. * The hive stash will not reset if the rescue animation is currently playing.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values.
# * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`.
# * The hive stash will not reset if the rescue animation is currently playing.
(/Fortnite.com/Devices/hive_stash_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
