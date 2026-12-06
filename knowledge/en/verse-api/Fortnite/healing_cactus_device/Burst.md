# healing_cactus_device.Burst

> Summary: Burst the plant if the device is enabled, passing in the triggering `agent`. If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>(Agent:agent):void = external {}

# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
