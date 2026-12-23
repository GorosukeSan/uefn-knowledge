# player_ui.SetFocus

> Summary: Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect. If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called, unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
# If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
# unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
SetFocus<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add a button_loud with InputMode All and SetFocus, SetFocus on a text_block that was not added, remove it` → `no error`

## Specification (declarations)
- In the editor: neither adding `button_loud` with `InputMode All` and doing `SetFocus`, nor doing `SetFocus` on a `text_block` that was not added, caused an error.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Focus(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.SetFocus(Widget)
```
