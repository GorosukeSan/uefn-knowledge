# interactable_component.InteractMessage

> Summary: Returns an appropriate message to display to players to communicate the current state of the interactable.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns an appropriate message to display to players to communicate the current state of the interactable.
InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default InteractMessage of interactable_component{} (not basic) (enabled / after Disable)` → `enabled="Interact" disabled="Can't Interact"`

## Specification
- The declaration is `InteractMessage<native><native_callable><public>(Agent:agent)<decides><reads>:message`. For each agent, it returns the status text shown to the player.
- The base default is `Interact` when enabled and `Can't Interact` after Disable (UEFN editor record). The default of `basic_interactable_component` is `Interact` / `Cannot Interact` (different wording).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Interact<localizes>:message = "調べる"

my_interactable := class<final_super>(interactable_component):
    InteractMessage<override>(Agent:agent)<decides><reads>:message =
        CanInteract[Agent]
        Interact
```
