# timer.Play

> Summary: Begin updating from the starting state. Subsequent calls to `Play()` will restart.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Begin updating from the starting state. Subsequent calls to `Play()` will restart.
Play<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → after 0.3 seconds → right after Play again` → `after0.3s seconds=0.301000 playing=true paused=false | replayed seconds=0.000000`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

play_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        T := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 5.0}
        # 再生中に呼ぶと最初からやり直す
        T.Play()
```
