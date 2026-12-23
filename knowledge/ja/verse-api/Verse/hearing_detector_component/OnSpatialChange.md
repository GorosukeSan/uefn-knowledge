# hearing_detector_component.OnSpatialChange

> 要約: 対になる emitter との重なりが変わったときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnSpatialChange を上書きした detector で、emitter を置いて 0.3 秒 → 遠くへ動かして 0.3 秒` → `onSpatialChange=[Active,Active,Active,Active,Active,Active,Inactive] events=[]`

## 仕様
- 実機: 上書きした `OnSpatialChange` は emitter を置いて動かしたとき `Active` が繰り返し来て、最後に遠ざけると `Inactive` が来た（`RemoveFromEntity` でも `Inactive`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onspatialchange_example := class(hearing_detector_component):
    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void =
        (super:)OnSpatialChange(Emitter, State)
        Print("overlap changed")
```
