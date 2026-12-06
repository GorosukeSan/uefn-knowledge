# basic_interactable_component.InteractMessage

> Summary: basic_interactable_component.InteractMessage
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4020}
InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `@available {MinUploadedAtFNVersion := 4020}` (usable in projects uploaded with v40.20 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default InteractMessage (enabled / after Disable)` → `enabled="Interact" disabled="Cannot Interact"`
