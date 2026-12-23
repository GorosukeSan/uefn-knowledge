# sight_emitter_component.GetSightData

> 要約: 指定した detector 位置から見たときの sight_data を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns this emitter's current sight_data, evaluated from the given detector position.
GetSightData<public>(DetectorPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:sight_data = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `500 手前の点と、上 5000 の点から GetSightData` → `near clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) det=(L=-1200.000000,U=2000.000000,F=0.000000) | far clarity=1.000000`

## 仕様
- 実機: 500 手前の点から呼ぶと `clarity=1.000000`、`pos` が emitter の位置、`det` が渡した点。上 5000 の点からでも `clarity=1.000000`（距離で `Clarity` は変わらない）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

Report(Emitter:sight_emitter_component, DetectorPosition:vector3)<transacts>:void =
    # 検出側の位置から見た、いまの見え方
    Data := Emitter.GetSightData(DetectorPosition)
    Print("clarity: {Data.Clarity}")
```
