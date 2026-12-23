# creative_object_interface.GetPlayspace

> Summary: Returns the `fort_playspace` that `CreativeObject` belongs to.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the `fort_playspace` that `CreativeObject` belongs to.
(CreativeObject:creative_object_interface).GetPlayspace<native><public>()<transacts>:fort_playspace
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayspace(...)` on a value of `creative_object_interface`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# オブジェクトが属するプレイスペースを取り、参加者数を数える。
getplayspace_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Playspace := Prop.GetPlayspace()
        Print("プレイヤー: {Playspace.GetPlayers().Length} 人")
```
