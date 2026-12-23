# creative_prop.SetMaterial

> Summary: Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the material to, otherwise defaults to the 0 (default) Mesh element
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the material to, otherwise defaults to the 0 (default) Mesh element
SetMaterial<native><public>(Material:material, ?Index:int = external {})<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Assets }

# 小道具のマテリアルを差し替える。Index を省くと 0 番に入る。
setmaterial_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}
    @editable
    NewMaterial:?material = false

    OnBegin<override>()<suspends>:void =
        if (Material := NewMaterial?):
            Prop.SetMaterial(Material)
```
