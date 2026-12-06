# widget.GetRootWidget

> Summary: Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself. Fails if this `widget` is not in the `player_ui`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself.
# Fails if this `widget` is not in the `player_ui`.
GetRootWidget<native><public>()<transacts><decides>:widget
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetRootWidget of the text and the canvas in canvas > overlay > text (before and after adding to the screen)` → `offScreen: text->none canvas->none | onScreen: text->same canvas->same canvasParent=none`
- Partially verified (v44.00, in the editor): `Round trip with another widget: GetRootWidget of a standalone text_block and a child of a stack_box, before adding to the screen, after, and after removing with RemoveWidget` → `off screen: lone text->none stack_box child->none stack_box->none | on screen: lone text->same stack_box child->same stack_box->same | after RemoveWidget: lone text->none stack_box child->none`
- Partially verified (v44.00, in the editor): `A different creation order: add the canvas to the screen first and then AddWidget a child, and GetRootWidget and GetParentWidget after RemoveWidget of the child` → `child added after canvas is on screen: root=same parent=same | child removed again: root=none parent=none`

## Notes
- Before being added to the screen, every widget fails (text and canvas both give none).
