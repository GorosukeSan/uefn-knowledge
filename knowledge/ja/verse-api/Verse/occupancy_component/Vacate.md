# occupancy_component.Vacate

> 要約: 占有者を外す。占有されていないときは何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Clear the occupant. No-op when unoccupied.
Vacate<final><public>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X で Occupy → Vacate → Y で Occupy、空の状態で Vacate を 2 回` → `vacated[en=t can=t occupant=none] reocc=ok empty_vacate=done`

## 仕様
- 実機: X で `Occupy` → `Vacate` で `occupant=none`、別の entity で `Occupy` は成功。空の状態で `Vacate` を 2 回呼んでもエラーにならない。
- 実機: `Vacate` で `VacatedEvent` が 1 回、相手の component は自分自身。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Leave(Seat:occupancy_component)<transacts>:void =
    # 占有されていなければ何もしない
    Seat.Vacate()
```
