# player.IsActive

> Summary: Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
IsActive<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `IsActive[] with a participating player` → `active`

## Specification
- It fails for an NPC agent or a player who has already left (digest description: "joined the game and not yet left").

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

IsJoined(P:player):logic =
    if (P.IsActive[]):
        return true
    false
```
