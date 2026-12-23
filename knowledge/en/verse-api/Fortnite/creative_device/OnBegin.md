# creative_device.OnBegin

> Summary: Override to add custom logic when the game experience begins.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Override to add custom logic when the game experience begins.
OnBegin<native_callable><public>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSimulationEntity[]` succeeded inside OnBegin (after `Sleep(2.0)`) and was the same value as taken again in later cases (`sameAsCached=1`). All cases in this test are called from OnBegin
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ゲーム体験の開始時に実行する処理を書くためにオーバーライドする。待機できる（`<suspends>`）。
onbegin_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.OnBegin()
```
