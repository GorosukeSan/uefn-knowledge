# health_component.OnReceive

> Summary: Adjustments arrive as scene events (senders build them and SendUp to the target). A processed event is consumed to stop it climbing past the first health component; unhandled events keep traversing.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Adjustments arrive as scene events (senders build them and SendUp to
# the target). A processed event is consumed to stop it climbing past the
# first health component; unhandled events keep traversing.
OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SendUp on a 100/100 pool: damage 30 → heal 10 → damage 500` → `damage30: consumed=true hp=70.000000 results=1[30.000000;] excess=0 | heal10: consumed=true hp=80.000000 | damage500: hp=0.000000 results=1[80.000000;] excess=1 alive=no | events damaged=2 healed=1 died=1`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onreceive_example := class(health_component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        # 既定の処理（ダメージ・回復の適用）に任せる
        (super:)OnReceive(SceneEvent)
```
