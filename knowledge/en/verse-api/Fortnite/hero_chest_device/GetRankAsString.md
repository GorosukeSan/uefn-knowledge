# hero_chest_device.GetRankAsString

> Summary: Returns the chest rank as a `string`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the chest rank as a `string`.
GetRankAsString<public>():string = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チェストのランクを`string`で返す。
getrankasstring_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetRankAsString()
        Print("GetRankAsString の値: {Value}")
```
