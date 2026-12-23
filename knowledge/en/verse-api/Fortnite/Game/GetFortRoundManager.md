# Game.GetFortRoundManager

> Summary: Returns the round manager from the simulation entity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the round manager from the simulation entity.
(InEntity:entity).GetFortRoundManager<public>()<transacts><decides>:fort_round_manager = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetFortRoundManager(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetFortRoundManager[] on the simulation entity and on a freshly created entity` → `fromSim=ok fromNew=fail`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シミュレーション entity からラウンドマネージャーを取る。
getfortroundmanager_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[], RoundManager := Entity.GetFortRoundManager[]):
            Print("ラウンドマネージャーが取れた")
        else:
            Print("ラウンドマネージャーが無い")
```
