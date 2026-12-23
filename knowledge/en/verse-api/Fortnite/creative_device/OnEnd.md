# creative_device.OnEnd

> Summary: Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
OnEnd<native_callable><public>():void = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Coroutines started inside `OnEnd` may not run

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲーム体験の終了時に実行する処理を書くためにオーバーライドする。
onend_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.OnEnd()
```
