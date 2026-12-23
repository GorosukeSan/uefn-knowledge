# component.OnBeginSimulation

> Summary: Called when the component begins simulating within the scene. * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately. * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Called when the component begins simulating within the scene.
# * Use this to set up TickEvent callbacks or other setup that must be guaranteed to complete immediately.
# * `OnAddedToScene` is guaranteed to run before `OnBeginSimulation`.
OnBeginSimulation<native><native_callable><protected>():void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Order of the hooks 0.1 seconds after adding to an entity in the scene` → `log=Added,Begin,Simulate`

## Specification
- In the same `AddComponents` array, with the asker placed before the other, `IsSimulating[]` of the other found with `GetComponent` inside `OnBeginSimulation` failed. Placing the other first succeeded (verified (v43.00, in the editor). This disagrees with the digest comment on `GetComponent`).
- If an entity created at runtime (such as a prefab) is moved with `SetGlobalTransform` inside `OnBeginSimulation` of the root component, child entities stay where they were created. Moving after `Sleep(0.0)` of `OnSimulate` makes the children follow (verified (v43.00, in the editor)).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 購読・同期の初期化はここ。待つ処理は OnSimulate へ
        Print("begin")
```
