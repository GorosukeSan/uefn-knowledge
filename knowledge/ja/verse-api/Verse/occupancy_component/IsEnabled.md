# occupancy_component.IsEnabled

> 要約: 有効なら成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if this is enabled, fails if it's disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作った直後 / Disable 後 / Enable 後` → `default=t disabled=f reenabled=t`

## 仕様
- 実機: 作った直後は成功、`Disable` 後は失敗、`Enable` 後は成功（`default=t disabled=f reenabled=t`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Report(Seat:occupancy_component)<transacts>:void =
    if (Seat.IsEnabled[]):
        Print("seat enabled")
    else:
        Print("seat disabled")
```
