# scene_event

> Summary: An event which can be sent through the scene graph.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An event which can be sent through the scene graph.
scene_event<native><public> := interface:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach probe_component to both parent and child and SendUp a custom scene_event from the child` → `sendUp ret=false parentReceived=1 childReceived=1`
