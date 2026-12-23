# objective.SignalProgressEvent

> 要約: `ProgressEvent` を発火させる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Signals `ProgressEvent`.
SignalProgressEvent<native><final><protected>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `未開始のまま SignalProgressEvent を 2 回 → ProgressEvent の回数` → `activateEv=0 deactivateEv=0 completeEv=0 progressEv=0 state=Inactive`

## 例
```verse
using { /Verse.org/Progression }
counter_objective := class(objective):
    var Count:int = 0
    Bump()<transacts>:void =
        set Count += 1
        SignalProgressEvent()
```
