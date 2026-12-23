# hive_stash_device.HasLinkedSpawner

> Summary: Succeeds if the device currently has a linked spawner, fails otherwise.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the device currently has a linked spawner, fails otherwise.
HasLinkedSpawner<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# スポナーが紐づけられていれば成功し、なければ失敗する（`<decides>`）。
haslinkedspawner_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.HasLinkedSpawner[]):
            Print("HasLinkedSpawner が成功した")
        else:
            Print("HasLinkedSpawner が失敗した")
```
