# spatial_sense_detector.RegisterDetector

> 要約: detector を知覚システムに登録する。component でない、または登録済みなら失敗。cancelable を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンに付けた hearing detector で RegisterDetector[] → 返った cancelable を Cancel してもう一度` → `afterAdd=ok afterCancelOwn=ok`

## 仕様
- 実機: シーンに付けた hearing detector で `RegisterDetector[]` は成功し、返った `cancelable` を `Cancel` した後の再登録も成功（`afterAdd=ok afterCancelOwn=ok`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Enroll(Detector:spatial_sense_detector)<transacts>:?cancelable =
    # component でない実装や登録済みの detector では失敗する
    if (Registration := Detector.RegisterDetector[]):
        option{Registration}
    else:
        false
```
