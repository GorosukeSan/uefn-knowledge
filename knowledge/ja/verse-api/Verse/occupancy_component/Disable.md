# occupancy_component.Disable

> 要約: 無効にする。無効の occupancy_component は占有できない（今の占有者はそのまま）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
Disable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X で占有中に Disable → Y で Occupy → Vacate して Enable` → `withOcc[en=f can=t occupant=some] disabled[en=f can=t occupant=none] occ=fail enabled[en=t can=t occupant=none]`

## 仕様
- 実機: 占有中に `Disable` すると `en=f occupant=some`（占有者は残る）。`Vacate` した後も無効のまま別の entity で `Occupy` すると失敗した（`occ=fail`）。
- 実機: `Disable` 後の `IsEnabled` は失敗。
- 実機: 占有中でも `CanOccupy` は成功し、`Disable` の後も `can=t`（`CanOccupy` は有効かどうかを見ない）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CloseSeat(Seat:occupancy_component):void =
    # 今の占有者はそのまま
    Seat.Disable()
```
