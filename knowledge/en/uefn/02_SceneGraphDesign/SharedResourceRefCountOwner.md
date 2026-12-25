# Create one "owner" for shared devices and shared settings (per-player reference counts)

> Summary: A shared device that does not count how many times it was applied (one device used by several systems), or a shared setting where the last write wins, lets one side's "remove" remove the other side's share too. Create one owner that counts Acquire / Release per player, and make every system apply and remove through it.
> Applies to: UEFN v43.12

## Problem / Background
- Example: suppose two systems share one third-person control device. A `RemoveFrom` on one side removes the other side's share too. In the v44.10 digest, `gameplay_controls_device` has only `AddTo`, `AddToAll`, `RemoveFrom` and `RemoveFromAll` besides `Enable` and `Disable`. No function reads how many times it was applied. `RemoveFromAll` removes it from everyone.
- A last-write-wins shared setting, such as a global mix, is also overwritten depending on order, for example because a re-apply runs on the side whose registration was removed (step 3 of [Event ordering and the "if accepted, it must complete" contract](EventOrderingAndCompletionContract.md)).

## Solution

### 1. Create an owner that counts per player, and make every system apply and remove through it
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The owner (our own). Attach / Detach do the actual applying and removing on the device (omitted here)
shared_device_owner<public> := class<final>:
    var Counts:[player]int = map{}

    Attach(P:player):void = {}
    Detach(P:player):void = {}

    # actually apply only on 0 → 1
    Acquire<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = N + 1) {}
        if (N = 0) then Attach(P)

    # actually remove only on 1 → 0
    Release<public>(P:player):void =
        N := Counts[P] or 0
        if (N > 0, set Counts[P] = N - 1) {}
        if (N = 1) then Detach(P)

    # force back to 0 on leave, respawn and so on
    ForceRelease<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = 0) {}
        if (N > 0) then Detach(P)

# A system that uses it: share the same owner, never touch the device directly, and only call Acquire / Release
zone_user_component<public> := class<final_super>(component):
    Owner:shared_device_owner = shared_device_owner{}   # in practice, share one across all systems

    OnEnter<public>(P:player):void =
        Owner.Acquire(P)

    OnLeave<public>(P:player):void =
        Owner.Release(P)
```
(type-checked, v44.00)
- Because applying and removing are managed by count, even when several systems use the same device, one side's release does not remove the other side's share.
- On leave and respawn paths, always return to 0 with `ForceRelease`.

### 2. Cover the paths where the record and the actual state drift apart
- If a respawn removes the camera device, you get "the record says first person, the screen shows third person". Restore the record on the respawn event too.
- If a switching camera has no `OnEndSimulation`, a fixed camera stays when it is stopped midway.
- When the device cannot be found, do not apply it and run in the normal state (keep working even if it fails).

### 3. Input mappings have the same shape
- The UI input mapping (an input_mapping) is also, by default, applied and removed by reference count only while shown (the canonical pages are steps 1 and 5 of [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)). In v43.12, leaving it applied lets the UI take Esc / E.

## Anti-patterns
- Several systems applying and removing a shared device directly.

## Related
- [Event ordering and the "if accepted, it must complete" contract](EventOrderingAndCompletionContract.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [Player state tags](PlayerStateTags.md)
