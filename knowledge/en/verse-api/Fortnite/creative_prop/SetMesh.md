# creative_prop.SetMesh

> Summary: Changes the Mesh used by this instance.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Changes the Mesh used by this instance.
SetMesh<native><public>(Mesh:mesh)<transacts>:void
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

# 小道具のメッシュを差し替える。
setmesh_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}
    @editable
    NewMesh:?mesh = false

    OnBegin<override>()<suspends>:void =
        if (Mesh := NewMesh?):
            Prop.SetMesh(Mesh)
```
