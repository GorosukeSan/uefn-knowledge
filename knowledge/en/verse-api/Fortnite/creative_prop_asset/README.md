# creative_prop_asset

> Summary: The asset that a prop spawned from code is made from. Pass it to [SpawnProp](../Devices/SpawnProp.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Make it an `@editable` field so that the prop can be swapped later in the Details panel. Use `DefaultCreativePropAsset` as the initial value.

```verse
# In the class
@editable
CoinAsset:creative_prop_asset = DefaultCreativePropAsset
```

A prop already placed in the level is a [creative_prop](../creative_prop/README.md) instead. You choose both in the Details panel, but a `creative_prop` is the one object sitting there, while this is a mold you can spawn from many times.

## Behavior and notes
- If you forget to choose an asset, `SpawnProp` still succeeds and spawns a pink placeholder box. Seeing that box means the asset is not set.
- For preparing assets and the spawn limits, see [prop assets and spawning](../../../uefn/04_Gameplay_Platform/CreativePropAssetsAndSpawn.md).

## Declaration
```verse
@ignore_constructor_access_specifier
# Asset used to spawn `creative_prop` instances.
creative_prop_asset<native><public> := class<computes><concrete><final><epic_internal>:
```
