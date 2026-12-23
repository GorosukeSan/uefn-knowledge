# hearing_emitter_component.GetPassiveHearingData

> 要約: 常時出している音（passive）の hearing_data を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns this emitter's passive hearing_data.
GetPassiveHearingData<public>()<transacts>:hearing_data = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PassiveEmissionLoudness=50 の emitter の GetPassiveHearingData` → `loudness=50.000000 pos=(L=-600.000000,U=2000.000000,F=0.000000) tags=0 entityPos=(L=-600.000000,U=2000.000000,F=0.000000)`

## 仕様
- 実機: `PassiveEmissionLoudness=50` の emitter で `loudness=50.000000`、`pos` と entity の位置が一致、`tags=0`。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Emitter:hearing_emitter_component)<transacts>:void =
    Data := Emitter.GetPassiveHearingData()
    Print("passive loudness: {Data.Loudness}")
```
