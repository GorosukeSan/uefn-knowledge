# interactable_component.CanInteract

> Summary: Returns whether the specified agent can interact.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns whether the specified agent can interact.
CanInteract<native><native_callable><public>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanInteract on a player (enabled / after Disable)` → `enabled=ok disabled=fail`

## Specification
- Fails after `Disable` and returns to success with `Enable` (UEFN editor record).
- In `basic_interactable_component`, it also fails during the global cooldown and the personal cooldown (both are UEFN editor records; setting `SetRemainingDurationForAgent` back to 0 returns to success).
- `fort_item_pickup_interactable_component` overrides `CanInteract` natively, and it fails on a held item that is in the inventory (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# その agent がインタラクトできる component だけ
Usable(Cs:[]interactable_component, A:agent)<reads>:[]interactable_component =
    for (C : Cs, C.CanInteract[A]):
        C

my_interactable := class<final_super>(interactable_component):
    # 親の判定（有効かどうか）に、自前の条件を足す
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
```
