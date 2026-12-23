# widget.GetParentWidget

> Summary: Returns the `widget`'s parent `widget`. Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the `widget`'s parent `widget`.
# Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
GetParentWidget<native><public>()<transacts><decides>:widget
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetParentWidget before putting in a canvas / after / after removing` → `alone=none inCanvas=same afterRemove=none`

## Specification (declarations)
- The return value is `widget` (the direct parent). It fails for a widget not added to the screen and for the root widget (digest; in the editor: none before being put in a canvas).
- A parent is a container holding the content of `canvas` / `overlay` / `stack_box` / `button`. The parent is set when put in with `AddWidget`, and it fails again after removal with `RemoveWidget` (in the editor: none after removal).
- The new content swapped in with `button.SetWidget` has parent `button`, and the parent of the old content is none (in the editor). Slot types (`button_slot` and so on) are structs and cannot be a parent.
- A widget added directly to `player_ui` is a "root", so `GetParentWidget` fails (in the editor: parent=none).
- Since the `Slots` field stays 0 even after `AddWidget`, `GetParentWidget` is more reliable for checking whether this widget is in a container (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

HasParent(Item:widget)<transacts>:logic =
    if (Parent := Item.GetParentWidget[]):
        true
    else:
        false
```
