# widget.IsEnabled

> Summary: `true` if this `widget` can be modified interactively by the player.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# `true` if this `widget` can be modified interactively by the player.
IsEnabled<native><public>():logic
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default IsEnabled, and the child's IsEnabled when the parent is SetEnabled(false)` → `default=true childWhenParentDisabled=true parent=false`
- Partially verified (v44.00, in the editor): `Another container and depth: a child whose overlay / stack_box parent is disabled, and a grandchild whose root is disabled in canvas > overlay > text. For contrast, SetEnabled(false) on the child itself` → `overlay disabled: child=true parent=false | stack_box disabled: child=true | canvas>overlay>text, canvas disabled: grandchild=true middle=true | control, child itself disabled=false`
- Partially verified (v44.00, in the editor): `A different state: after adding to the screen, SetEnabled(false) on the parent and read IsEnabled of the text and button children. Set back to true again` → `on screen, canvas disabled: text child=true button child=true canvas=false | re-enabled: text child=true button child=true canvas=true`

## Specification (declarations)
- The digest description is "`true` if the player can change this widget interactively".
- The default is `true` (in the editor). It is also `true` before being added to the screen.
- Even with the parent set to `SetEnabled(false)`, the child's `IsEnabled` stays `true` (in the editor). So the return value reads as the value set on that widget itself (not the effective value inherited from the parent).
- Both `IsEnabled` and `GetVisibility` (in the editor) return only the child's own value and are not affected by the parent.

## Notes
- Even if the parent is SetEnabled(false), the child's IsEnabled stays true.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CanClick(Item:widget):logic =
    Item.IsEnabled()
```
