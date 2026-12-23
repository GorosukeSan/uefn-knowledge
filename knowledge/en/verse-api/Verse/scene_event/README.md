# scene_event

> Summary: An event which can be sent through the scene graph.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# An event which can be sent through the scene graph.
scene_event<native><public> := interface:
```

## Behavior in the editor
- v44.00: `Attach probe_component to both parent and child and SendUp a custom scene_event from the child` → `sendUp ret=false parentReceived=1 childReceived=1`
