# occupancy_component.CanOccupy

> 要約: 占有できる（有効で、まだ占有されていない）かを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Reports whether this component can be occupied, i.e. not disabled or already occupied.
CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のとき / X が占有中に X で / X が占有中に Y で` → `free=t sameAgain=t other=t`

## 仕様
- 実機: 空のとき、X が占有中に X で、X が占有中に Y で、どれも成功（`free=t sameAgain=t other=t`）。digest の説明と違って「占有済みでも成功」。

## 注意点
- v44.00 の実機では、占有中でも Disable の後でも成功した（digest の説明「無効か占有済みなら失敗」と違う）。占有できるかは `Occupy[]` の成否で判断する（片側だけ確認（v44.00 実機））。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

IsFree(Seat:occupancy_component, Who:entity)<reads>:logic =
    if (Seat.CanOccupy[Who]):
        true
    else:
        false
```
