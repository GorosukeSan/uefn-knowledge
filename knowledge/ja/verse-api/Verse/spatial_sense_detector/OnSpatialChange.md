# spatial_sense_detector.OnSpatialChange

> 要約: 対になる emitter との重なりが変わったときに呼ばれる（上書き用）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Fires on overlap changes between this detector and a paired emitter.
OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnSpatialChange を上書きした detector で、emitter を置く → RemoveFromEntity` → `onSpatialChange=[Active,Active,Active,Active,Active,Active,Active,Inactive]`

## 仕様
- 実機: `OnSpatialChange` を上書きした hearing detector に emitter を置くと `Active` が繰り返し報告され、`RemoveFromEntity` すると最後に `Inactive` が来た。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onspatialchange_example := class<final_super>(component, spatial_sense_detector):
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = hearing_emitter_component

    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void =
        Print("overlap changed")
```
