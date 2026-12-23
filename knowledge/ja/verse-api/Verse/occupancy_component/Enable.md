# occupancy_component.Enable

> 要約: Enable this, allowing it to be occupied.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Enable this, allowing it to be occupied.
Enable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsEnabled の読み返しと、占有できるかの変化）: `Disable → IsEnabled・CanOccupy・Occupy → Enable → 同じ 3 つ → 2 人目の Occupy` → `disabled en=0 can=1 occupy=0 | enabled en=1 can=1 occupy=1 second=0`

## 仕様
- 実機: 占有中に `Disable`、`Vacate`、`Enable` と進めた最後の状態は `en=t occupant=none`（有効に戻る）。
- 実機: 作った直後の `IsEnabled` は成功（既定は有効）、`Disable` 後は失敗、`Enable` 後は成功。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OpenSeat(Seat:occupancy_component):void =
    Seat.Enable()
```
