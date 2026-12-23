# hero_chest_device.IsLockedForAll

> Summary: Succeeds if the chest's default locked state is Locked. * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the chest's default locked state is Locked.
# * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
IsLockedForAll<public>()<transacts><decides>:void = external {}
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

# チェストの既定のロック状態がロックなら成功する（`<decides>`）。
islockedforall_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsLockedForAll[]):
            Print("IsLockedForAll が成功した")
        else:
            Print("IsLockedForAll が失敗した")
```
